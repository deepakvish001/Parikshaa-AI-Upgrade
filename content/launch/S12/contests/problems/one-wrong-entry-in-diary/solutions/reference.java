import java.io.*;
import java.util.*;

public class Main {
    // Return how many positions of diary can be struck out.
    static int strikeChoices(int[] diary, int[] record) {
        int m = diary.length, n = record.length;
        int[] need = new int[m + 1], start = new int[m + 1];
        Arrays.fill(need, n + 1);
        Arrays.fill(start, -1);
        need[0] = 0;
        for (int j = 0, k = 0; j < n; j++)
            if (k < m && record[j] == diary[k]) need[++k] = j + 1;
        start[m] = n;
        for (int j = n - 1, k = m - 1; j >= 0; j--)
            if (k >= 0 && record[j] == diary[k]) start[k--] = j;
        int total = 0;
        for (int i = 0; i < m; i++) {
            if (need[i] <= start[i + 1]) total++;  // viz: strike
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt();
        int[] diary = new int[m], record = new int[n];
        for (int i = 0; i < m; i++) diary[i] = in.nextInt();
        for (int i = 0; i < n; i++) record[i] = in.nextInt();
        System.out.println(strikeChoices(diary, record));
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
