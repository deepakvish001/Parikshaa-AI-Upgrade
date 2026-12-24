import java.io.*;
import java.util.*;

public class Main {
    static int longestClimb(int[] score, int G, int D) {
        int n = score.length, size = 1, top = 0;
        for (int x : score) top = Math.max(top, x);
        while (size <= top) size *= 2;
        int[] tree = new int[2 * size];
        int[] best = new int[n];
        int longest = 0;
        for (int i = 0; i < n; i++) {
            if (i >= G)
                for (int at = size + score[i - G]; at > 0 && tree[at] < best[i - G]; at /= 2) tree[at] = best[i - G];
            int found = 0;
            for (int lo = size + Math.max(0, score[i] - D), hi = size + score[i]; lo < hi; lo /= 2, hi /= 2) {
                if ((lo & 1) == 1) found = Math.max(found, tree[lo++]);
                if ((hi & 1) == 1) found = Math.max(found, tree[--hi]);
            }
            best[i] = found + 1;
            longest = Math.max(longest, best[i]);  // viz: match
        }
        return longest;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), G = in.nextInt(), D = in.nextInt();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        System.out.println(longestClimb(score, G, D));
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
