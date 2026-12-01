import java.io.*;
import java.util.*;

public class Main {
    // Index of the largest value in a[i ..]; on a tie, the first such index.
    static int bestIndexFrom(long[] a, int i) {
        // Base case: only a[i] is left, so i is the answer.
        if (i == a.length - 1) {
            return i;  // viz: base
        }
        // Leap of faith: j is the first index of the largest value in a[i + 1 ..].
        int j = bestIndexFrom(a, i + 1);
        // >= keeps the earlier index i when a[i] ties with a[j].
        int best;
        if (a[i] >= a[j]) best = i;
        else best = j;
        return best;  // viz: back
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] a = new long[n];
        for (int k = 0; k < n; k++) a[k] = in.nextLong();
        int idx = bestIndexFrom(a, 0);
        StringBuilder out = new StringBuilder();
        out.append(a[idx]).append(' ').append(idx).append('\n');  // viz: print
        System.out.print(out);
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
