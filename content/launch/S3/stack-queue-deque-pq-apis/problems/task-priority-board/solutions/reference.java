import java.io.*;
import java.util.*;

public class Main {
    static final class Task {
        final String name;
        final int p, time;

        Task(String name, int p, int time) {
            this.name = name;
            this.p = p;
            this.time = time;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // PriorityQueue polls the SMALLEST element by its comparator, so "smaller" must mean
        // "serve first". Integer.compare never overflows; b.p - a.p would, near +-2 * 10^9.
        PriorityQueue<Task> board = new PriorityQueue<>((a, b) -> {
            if (a.p != b.p) return Integer.compare(b.p, a.p);
            if (a.time != b.time) return Integer.compare(a.time, b.time);
            return a.name.compareTo(b.name);
        });
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("add")) {
                String name = st.nextToken();
                int p = Integer.parseInt(st.nextToken());
                int time = Integer.parseInt(st.nextToken());
                board.offer(new Task(name, p, time));                          // viz: add
            } else {
                Task t = board.poll();
                if (t != null) {
                    out.append(t.name).append('\n');                           // viz: serve
                } else {
                    out.append("IDLE\n");                                      // viz: idle
                }
            }
        }
        System.out.print(out);
    }
}
