import java.util.*;
import java.io.*;

public class Main {
    // A queue built from two stacks. Move items from in to out ONLY when out is empty,
    // and then move all of them. Count every single item moved.
    static Deque<Long> in = new ArrayDeque<>(), out = new ArrayDeque<>();
    static long moves = 0;

    static void push(long x) {
        // TODO: your code here
    }

    // Return the oldest item and remove it, or null when the queue is empty.
    static Long pop() {
        // TODO: your code here
        return null;
    }

    // Return the oldest item without removing it, or null when the queue is empty.
    static Long peek() {
        // TODO: your code here
        return null;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("push")) {
                push(Long.parseLong(st.nextToken()));
            } else {
                Long v = op.equals("pop") ? pop() : peek();
                sb.append(v == null ? "EMPTY" : v.toString()).append('\n');
            }
        }
        sb.append("moves ").append(moves).append('\n');
        System.out.print(sb);
    }
}
