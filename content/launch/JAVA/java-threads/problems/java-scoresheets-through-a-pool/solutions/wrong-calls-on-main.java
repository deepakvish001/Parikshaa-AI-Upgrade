import java.io.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

class Sheet {
    private final int[][] balls;
    final AtomicInteger outside = new AtomicInteger();

    Sheet(int[][] balls) { this.balls = balls; }

    int size(int i) { return balls[i].length; }

    int ball(int i, int j) {
        if (!Thread.currentThread().getName().startsWith("helper")) outside.incrementAndGet();
        if (i == 0 && j == 0) {
            try {
                Thread.sleep(150);
            } catch (InterruptedException e) {
                throw new RuntimeException(e);
            }
        }
        if (balls[i][j] < 0) throw new IllegalStateException("torn sheet");
        return balls[i][j];
    }
}

public class Main {
    static int[] totals(ExecutorService pool, Sheet sheet, int t) throws InterruptedException {
        List<Future<Integer>> parts = new ArrayList<>();
        for (int i = 0; i < t; i++) {
            int innings = i;
            Callable<Integer> add = () -> {
                int sum = 0;
                for (int j = 0; j < sheet.size(innings); j++) sum += sheet.ball(innings, j);
                return sum;
            };
            FutureTask<Integer> now = new FutureTask<>(add);
            now.run();
            parts.add(now);
        }
        int[] res = new int[t];
        for (int i = 0; i < t; i++) {
            try {
                res[i] = parts.get(i).get();
            } catch (ExecutionException e) {
                res[i] = -1;
            }
        }
        return res;
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int t = in.nextInt();
        int[][] balls = new int[t][];
        for (int i = 0; i < t; i++) {
            balls[i] = new int[in.nextInt()];
            for (int j = 0; j < balls[i].length; j++) balls[i][j] = in.nextInt();
        }
        Sheet sheet = new Sheet(balls);
        ExecutorService pool = Executors.newFixedThreadPool(3, new ThreadFactory() {
            private final AtomicInteger made = new AtomicInteger();

            public Thread newThread(Runnable r) {
                Thread th = new Thread(r, "helper-" + made.incrementAndGet());
                th.setDaemon(true);
                return th;
            }
        });
        int[] res = totals(pool, sheet, t);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < res.length; i++) out.append(i > 0 ? " " : "").append(res[i]);
        System.out.println(out);
        System.out.println(sheet.outside.get());
        System.out.flush();
        pool.shutdownNow();
        System.exit(0);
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
