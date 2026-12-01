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

    // Bug: a comparator chain that skips the time rule: highest priority, then the smallest
    // name. 2 tasks with the same priority are served by name, even when the later name was
    // posted earlier.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        Comparator<Task> order = Comparator.comparingInt((Task t) -> t.p).reversed()
                .thenComparing(t -> t.name);
        PriorityQueue<Task> board = new PriorityQueue<>(order);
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
