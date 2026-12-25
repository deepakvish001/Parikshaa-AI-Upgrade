import java.io.*;
import java.util.*;

public class Main {
    // Return the cut-off height after every tree.
    static int[] cutOffs(int[] h) {
        PriorityQueue<Integer> tall = new PriorityQueue<>();
        PriorityQueue<Integer> rest = new PriorityQueue<>(Collections.reverseOrder());
        int[] answer = new int[h.length];
        for (int t = 1; t <= h.length; t++) {
            int x = h[t - 1];
            if (!tall.isEmpty() && x > tall.peek()) {
                tall.add(x);
                x = tall.poll();
            }
            rest.add(x);
            if (tall.size() < (t + 2) / 3) tall.add(rest.poll());
            answer[t - 1] = tall.peek();  // viz: cut
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] h = new int[in.nextInt()];
        for (int i = 0; i < h.length; i++) h[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int v : cutOffs(h)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
