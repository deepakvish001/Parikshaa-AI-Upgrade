import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n];
        for (int i = 0; i < n; i++) t[i] = in.nextInt();
        // The window is t[left..right]. maxd holds positions whose readings go down from front to back,
        // so t[maxd.peekFirst()] is the window's highest reading; mind goes up, so t[mind.peekFirst()] is the lowest.
        ArrayDeque<Integer> maxd = new ArrayDeque<>(), mind = new ArrayDeque<>();
        int best = 0, left = 0;
        for (int right = 0; right < n; right++) {
            int v = t[right];
            while (!maxd.isEmpty() && t[maxd.peekLast()] <= v) maxd.pollLast();
            maxd.addLast(right);
            while (!mind.isEmpty() && t[mind.peekLast()] >= v) mind.pollLast();
            mind.addLast(right);
            while (t[maxd.peekFirst()] - t[mind.peekFirst()] > k) {
                left++;   // viz: shrink
                if (maxd.peekFirst() < left) maxd.pollFirst();
                if (mind.peekFirst() < left) mind.pollFirst();
            }
            best = Math.max(best, right - left + 1);   // viz: grow
        }
        System.out.println(best);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
