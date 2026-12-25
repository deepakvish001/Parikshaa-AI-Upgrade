import java.io.*;
import java.util.*;

public class Main {
    // to[i] for i = 1..n. Return the answer for every k in ks.
    static int[] liveTransformers(int n, int[] to, long[] ks) {
        int[] waiting = new int[n + 1];
        int[] height = new int[n + 1];
        int[] order = new int[n];
        int size = 0;
        for (int i = 1; i <= n; i++) waiting[to[i]]++;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int head = 0; head < size; head++) {
            int v = order[head], w = to[v];
            height[w] = Math.max(height[w], height[v] + 1);  // viz: peel
            if (--waiting[w] == 0) order[size++] = w;
        }
        int[] atLeast = new int[n + 2];
        for (int i = 0; i < size; i++) atLeast[height[order[i]]]++;
        for (int h = n; h >= 0; h--) atLeast[h] += atLeast[h + 1];
        int[] answer = new int[ks.length];
        for (int i = 0; i < ks.length; i++)
            answer[i] = n - size + (ks[i] <= n ? atLeast[(int) ks[i]] : 0);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        long[] ks = new long[q];
        for (int i = 0; i < q; i++) ks[i] = in.nextLong();
        StringBuilder out = new StringBuilder();
        for (int x : liveTransformers(n, to, ks)) out.append(x).append('\n');
        System.out.print(out);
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
