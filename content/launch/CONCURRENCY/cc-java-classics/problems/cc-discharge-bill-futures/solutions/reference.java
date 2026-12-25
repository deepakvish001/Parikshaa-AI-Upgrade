import java.io.*;
import java.util.*;
import java.util.concurrent.*;

public class Main {
    static final class Desk {
        private final Map<String, CompletableFuture<Integer>> answers = new ConcurrentHashMap<>();
        private final Map<String, Integer> asked = new ConcurrentHashMap<>();
        private final Map<Integer, Integer> wards = new ConcurrentHashMap<>();

        CompletableFuture<Integer> answer(String key) {
            return answers.computeIfAbsent(key, k -> new CompletableFuture<>());
        }

        private CompletableFuture<Integer> ask(String what, int id) {
            asked.merge(what, 1, Integer::sum);
            return answer(what + id);
        }

        int times(String what) {
            return asked.getOrDefault(what, 0);
        }

        CompletableFuture<Integer> record(int id) {
            return ask("record", id);
        }

        CompletableFuture<Integer> insurance(int id) {
            return ask("ins", id);
        }

        CompletableFuture<Integer> bill(int id, int ward) {
            CompletableFuture<Integer> bill = ask("bill", id);
            if (!Integer.valueOf(ward).equals(wards.get(id))) return CompletableFuture.failedFuture(new IllegalStateException("wrongward"));
            return bill;
        }
    }

    static final class Step {
        final int bill;
        final String problem;

        Step(int bill, String problem) {
            this.bill = bill;
            this.problem = problem;
        }
    }

    static String reason(Throwable e) {
        if (e instanceof CompletionException && e.getCause() != null) e = e.getCause();
        return e.getMessage();
    }

    static CompletableFuture<String> line(Desk desk, int id) {
        CompletableFuture<Integer> cover = desk.insurance(id).exceptionally(e -> 0);
        CompletableFuture<Step> step = desk.record(id)
                .handle((ward, e) -> e != null
                        ? CompletableFuture.completedFuture(new Step(0, "no record: " + reason(e)))
                        : desk.bill(id, ward).handle((bill, x) -> x != null
                                ? new Step(0, "bill failed: " + reason(x))
                                : new Step(bill, null)))
                .thenCompose(next -> next);
        return step.thenCombine(cover, (s, c) -> s.problem != null ? s.problem : "pay " + Math.max(0, s.bill - c));
    }

    static CompletableFuture<String> summary(List<CompletableFuture<String>> lines) {
        return CompletableFuture.allOf(lines.toArray(new CompletableFuture[0])).thenApply(done -> {
            int paid = 0, failed = 0;
            long total = 0;
            for (CompletableFuture<String> line : lines) {
                String text = line.join();
                if (text.startsWith("pay ")) {
                    paid++;
                    total += Long.parseLong(text.substring(4));
                } else {
                    failed++;
                }
            }
            return "paid " + paid + " failed " + failed + " total " + total;
        });
    }

    static void quiet() {
        ForkJoinPool.commonPool().awaitQuiescence(200, TimeUnit.MILLISECONDS);
    }

    public static void main(String[] args) throws Exception {
        Thread dog = new Thread(() -> {
            try {
                Thread.sleep(2500);
            } catch (InterruptedException e) {
                return;
            }
            System.out.println("STUCK");
            System.out.flush();
            Runtime.getRuntime().halt(0);
        });
        dog.setDaemon(true);
        dog.start();
        In in = new In();
        int p = in.nextInt(), e = in.nextInt();
        Desk desk = new Desk();
        List<CompletableFuture<String>> lines = new ArrayList<>();
        List<String> ready = Collections.synchronizedList(new ArrayList<>());
        for (int i = 1; i <= p; i++) {
            int id = i;
            CompletableFuture<String> one = line(desk, id);
            one.whenComplete((text, x) -> ready.add("patient " + id + ": " + (x == null ? text : "error")));
            lines.add(one);
        }
        List<String> total = Collections.synchronizedList(new ArrayList<>());
        summary(lines).whenComplete((text, x) -> total.add(x == null ? text : "summary error"));
        quiet();
        System.out.println("asked record " + desk.times("record") + " insurance " + desk.times("ins") + " bill " + desk.times("bill"));
        int shown = 0;
        boolean closed = false;
        for (int i = 0; i < e; i++) {
            String what = in.next();
            int id = in.nextInt();
            boolean ok = in.next().equals("ok");
            String value = in.next();
            CompletableFuture<Integer> answer = desk.answer(what + id);
            if (ok) {
                if (what.equals("record")) desk.wards.put(id, Integer.parseInt(value));
                answer.complete(Integer.parseInt(value));
            } else {
                answer.completeExceptionally(new IllegalStateException(value));
            }
            quiet();
            if (ready.size() == shown) System.out.println("wait");
            while (shown < ready.size()) System.out.println(ready.get(shown++));
            if (!closed && !total.isEmpty()) {
                System.out.println(total.get(0));
                closed = true;
            }
        }
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
