import java.io.*;
import java.util.*;

public class Main {
    static final int MAXV = 1000000;
    static int[] cnt = new int[MAXV + 1];   // made once, on the heap

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] a = new int[n];
            int distinct = 0;
            for (int i = 0; i < n; i++) {
                a[i] = in.nextInt();
                if (cnt[a[i]] == 0) distinct++;
                cnt[a[i]]++;
            }
            out.append(distinct).append('\n');
            for (int i = 0; i < n; i++) cnt[a[i]] = 0;   // reset only the boxes this test used
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
