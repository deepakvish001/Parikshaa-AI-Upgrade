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

    // Bug: compares priorities with b.p - a.p. For 2 * 10^9 and -2 * 10^9 the difference is
    // 4 * 10^9, which wraps around to a negative int, so the comparator says the LOW-priority
    // task goes first, and the heap order breaks.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        PriorityQueue<Task> board = new PriorityQueue<>((a, b) -> {
            if (a.p != b.p) return b.p - a.p;
            if (a.time != b.time) return a.time - b.time;
            return a.name.compareTo(b.name);
        });
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            if (st.nextToken().equals("add")) {
                String name = st.nextToken();
                int p = Integer.parseInt(st.nextToken());
                int time = Integer.parseInt(st.nextToken());
                board.offer(new Task(name, p, time));
            } else {
                Task t = board.poll();
                out.append(t == null ? "IDLE" : t.name).append('\n');
            }
        }
        System.out.print(out);
    }
}
