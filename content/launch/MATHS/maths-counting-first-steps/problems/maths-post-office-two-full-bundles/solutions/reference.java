import java.io.*;
import java.util.*;

public class Main {
    // Return the answer (or -1) for every m in queries.
    static long[] twoBundles(int[] c, int[] queries) {
        Arrays.sort(c);
        int k = c.length;
        long[] prefix = new long[k + 1];
        for (int i = 0; i < k; i++) prefix[i + 1] = prefix[i] + c[i];
        long[] answer = new long[queries.length];
        for (int j = 0; j < queries.length; j++) {
            int m = queries[j];
            if (k < 2 || c[k - 2] < m) {
                answer[j] = -1;  // viz: no
                continue;
            }
            int low = 0, high = k;
            while (low < high) {
                int mid = (low + high) / 2;
                if (c[mid] < m - 1) low = mid + 1;
                else high = mid;
            }
            long others = prefix[low] + (long) (k - low) * (m - 1);  // viz: sum
            answer[j] = others - (m - 1) + c[k - 1] + 1;  // viz: put
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        int q = in.nextInt();
        int[] c = new int[k];
        int[] queries = new int[q];
        for (int i = 0; i < k; i++) c[i] = in.nextInt();
        for (int i = 0; i < q; i++) queries[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long v : twoBundles(c, queries)) out.append(v).append(' ');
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
