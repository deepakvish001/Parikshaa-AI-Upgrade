import java.io.*;
import java.util.*;

public class Main {
    // phones[i] is the app set of phone i as a bit mask. Return one count for each phone.
    static long[] sharedExactly(int n, int m, int k, int[] phones) {
        int size = 1 << m;
        long[] table = new long[size], answer = new long[n];
        for (int x : phones) table[x]++;
        for (int j = 0; j < m; j++)
            for (int s = 0; s < size; s++)
                if ((s >> j & 1) == 0) table[s] += table[s | 1 << j];  // viz: up
        long[][] choose = new long[20][20];
        for (int a = 0; a <= m; a++) {
            choose[a][0] = 1;
            for (int b = 1; b <= a; b++) choose[a][b] = choose[a - 1][b - 1] + choose[a - 1][b];
        }
        for (int s = 0; s < size; s++) {
            int c = Integer.bitCount(s);
            table[s] *= c >= k ? ((c - k) % 2 != 0 ? -choose[c][k] : choose[c][k]) : 0;
        }
        for (int j = 0; j < m; j++)
            for (int s = 0; s < size; s++)
                if ((s >> j & 1) == 1) table[s] += table[s ^ 1 << j];  // viz: down
        for (int i = 0; i < n; i++) answer[i] = table[phones[i]] - (Integer.bitCount(phones[i]) == k ? 1 : 0);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] phones = new int[n];
        for (int i = 0; i < n; i++) phones[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : sharedExactly(n, m, k, phones)) out.append(v).append(' ');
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
