import java.io.*;
import java.util.*;

public class Main {
    // start[i], end[i] belong to meeting i + 1. Return {first, second}, or {0, 0}.
    static int[] firstClash(int[] start, int[] end) {
        Integer[] order = new Integer[start.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> {
            if (start[a] != start[b]) return Integer.compare(start[a], start[b]);
            if (end[a] != end[b]) return Integer.compare(end[a], end[b]);
            return Integer.compare(a, b);
        });
        for (int k = 1; k < order.length; k++) {
            int prev = order[k - 1], cur = order[k];
            if (start[cur] < end[prev]) return new int[] {prev + 1, cur + 1};  // viz: look
        }
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] start = new int[n];
        int[] end = new int[n];
        for (int i = 0; i < n; i++) {
            start[i] = in.nextInt();
            end[i] = in.nextInt();
        }
        int[] answer = firstClash(start, end);
        System.out.println(answer[0] + " " + answer[1]);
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
