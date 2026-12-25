import java.io.*;
import java.util.*;

public class Main {
    // Return {box number, boxes directly inside}.
    static int[] busiestBox(String log) {
        int[] held = new int[log.length() / 2 + 1];
        int[] open = new int[log.length() / 2 + 1];
        int boxes = 0, top = 0;
        for (int i = 0; i < log.length(); i++) {
            if (log.charAt(i) == '(') {
                if (top > 0) held[open[top - 1]]++;
                boxes++;  // viz: open
                open[top++] = boxes;
            } else {
                top--;
            }
        }
        int best = 1;
        for (int box = 2; box <= boxes; box++)
            if (held[box] > held[best]) best = box;
        return new int[] {best, held[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] a = busiestBox(in.next());
        System.out.println(a[0] + " " + a[1]);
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
