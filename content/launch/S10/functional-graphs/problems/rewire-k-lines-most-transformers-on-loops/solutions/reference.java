import java.io.*;
import java.util.*;

public class Main {
    // to[i] for i = 1..n. Return the largest number of transformers on loops.
    static int mostOnLoops(int n, int k, int[] to) {
        int[] waiting = new int[n + 1];
        int[] down = new int[n + 1];
        int[] order = new int[n];
        int[] chains = new int[n];
        int size = 0, made = 0;
        for (int i = 1; i <= n; i++) waiting[to[i]]++;
        for (int i = 1; i <= n; i++)
            if (waiting[i] == 0) order[size++] = i;
        for (int head = 0; head < size; head++) {
            int w = to[order[head]];
            if (--waiting[w] == 0) order[size++] = w;
        }
        boolean[] outside = new boolean[n + 1];
        for (int i = 0; i < size; i++) outside[order[i]] = true;
        for (int i = 0; i < size; i++) {
            int v = order[i];
            int length = down[v] + 1;  // viz: chain
            int w = to[v];
            if (outside[w] && length > down[w]) {
                if (down[w] > 0) chains[made++] = down[w];
                down[w] = length;
            } else {
                chains[made++] = length;
            }
        }
        Arrays.sort(chains, 0, made);
        int total = n - size;
        for (int i = 0; i < made && i < k; i++) total += chains[made - 1 - i];
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] to = new int[n + 1];
        for (int i = 1; i <= n; i++) to[i] = in.nextInt();
        System.out.println(mostOnLoops(n, k, to));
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
