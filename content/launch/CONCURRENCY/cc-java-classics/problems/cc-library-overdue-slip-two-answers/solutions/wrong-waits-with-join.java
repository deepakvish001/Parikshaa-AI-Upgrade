import java.io.*;
import java.util.*;
import java.util.concurrent.CompletableFuture;

interface Desk {
    int late(int days);
    int perDay(int category);
    int fine(int lateDays, int perDay);
    String print(int fine);
}

class Slips {
    static CompletableFuture<String> slip(CompletableFuture<Integer> days, CompletableFuture<Integer> category, Desk desk) {
        days.join();
        CompletableFuture<Integer> late = days.thenApply(desk::late);
        CompletableFuture<Integer> rate = category.thenApply(desk::perDay);
        return late.thenCombine(rate, desk::fine).thenApply(desk::print);
    }
}

public class Main {
    static void stuck() {
        System.out.println("STUCK");
        System.out.flush();
        Runtime.getRuntime().halt(0);
    }

    static String text(CompletableFuture<String> f) {
        if (!f.isDone()) return "wait";
        if (f.isCompletedExceptionally()) return "failed";
        return f.join();
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        int[][] rows = new int[q][3];
        for (int[] row : rows) {
            row[0] = in.nextInt();
            row[1] = in.nextInt();
            row[2] = in.next().equals("D") ? 0 : 1;
        }
        StringBuilder out = new StringBuilder();
        Thread driver = new Thread(() -> {
            for (int[] row : rows) {
                StringBuilder log = new StringBuilder();
                Desk desk = new Desk() {
                    public int late(int days) {
                        log.append('L');
                        return Math.max(0, days - 14);
                    }
                    public int perDay(int category) {
                        log.append('P');
                        return category * 2 + 1;
                    }
                    public int fine(int lateDays, int perDay) {
                        log.append('F');
                        return Math.max(0, lateDays - 1) * perDay;
                    }
                    public String print(int fine) {
                        log.append('S');
                        return fine > 0 ? "due " + fine : "clear";
                    }
                };
                CompletableFuture<Integer> days = new CompletableFuture<>();
                CompletableFuture<Integer> category = new CompletableFuture<>();
                CompletableFuture<String> result = Slips.slip(days, category, desk);
                for (int turn = 0; turn < 2; turn++) {
                    if ((turn == 0) == (row[2] == 0)) days.complete(row[0]);
                    else category.complete(row[1]);
                    String now = text(result);
                    if (turn == 0 && !now.equals("wait")) now = "done";
                    out.append(log).append(log.length() > 0 ? " " : "").append(now).append('\n');
                }
            }
        });
        driver.setDaemon(true);
        driver.start();
        driver.join(1500);
        if (driver.isAlive()) stuck();
        System.out.print(out);
        System.out.flush();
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
