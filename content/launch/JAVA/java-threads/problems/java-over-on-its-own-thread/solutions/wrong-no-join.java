import java.io.*;
import java.util.*;

class OverJob implements Runnable {
    private final int[] balls;
    private final Board board;

    OverJob(int[] balls, Board board) {
        this.balls = balls;
        this.board = board;
    }

    @Override
    public void run() {
        for (int b : balls) {
            if (b == -1) board.wicket();
            else board.addRuns(b);
        }
    }
}

class Board {
    private int runs, wickets;

    synchronized void addRuns(int r) { runs += r; }
    synchronized void wicket() { wickets++; }
    synchronized String show() { return runs + " " + wickets; }
}

public class Main {
    static void playOnThread(Runnable job, String name) throws InterruptedException {
        Thread t = new Thread(job, name);
        t.setDaemon(true);
        t.start();
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        Board board = new Board();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int[] balls = new int[in.nextInt()];
            for (int j = 0; j < balls.length; j++) balls[j] = in.nextInt();
            Runnable job = new OverJob(balls, board);
            String[] worker = {"nobody"};
            boolean slow = i == 0;
            Runnable watched = () -> {
                worker[0] = Thread.currentThread().getName();
                if (slow) {
                    try {
                        Thread.sleep(200);
                    } catch (InterruptedException e) {
                        return;
                    }
                }
                job.run();
            };
            playOnThread(watched, "over-" + (i + 1));
            out.append(worker[0]).append(' ').append(board.show()).append('\n');
        }
        System.out.print(out);
        System.out.flush();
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
