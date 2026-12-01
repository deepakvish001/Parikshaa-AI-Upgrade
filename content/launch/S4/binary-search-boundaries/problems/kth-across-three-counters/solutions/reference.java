import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n1 = in.nextInt(), n2 = in.nextInt(), n3 = in.nextInt(), q = in.nextInt();
        int[] L1 = new int[n1], L2 = new int[n2], L3 = new int[n3];
        for (int i = 0; i < n1; i++) L1[i] = in.nextInt();
        for (int i = 0; i < n2; i++) L2[i] = in.nextInt();
        for (int i = 0; i < n3; i++) L3[i] = in.nextInt();
        // G: every time of the 3 heats, sorted. Only these values can be an answer.
        int N = n1 + n2 + n3;
        int[] G = new int[N];
        System.arraycopy(L1, 0, G, 0, n1);
        System.arraycopy(L2, 0, G, n1, n2);
        System.arraycopy(L3, 0, G, n1 + n2, n3);
        Arrays.sort(G);
        // c1[t]: how many times of heat 1 are <= G[t] (the same for heats 2 and 3)
        int[] c1 = new int[N], c2 = new int[N], c3 = new int[N];
        int x1 = 0, x2 = 0, x3 = 0;
        for (int t = 0; t < N; t++) {
            int v = G[t];
            while (x1 < n1 && L1[x1] <= v) x1++;
            while (x2 < n2 && L2[x2] <= v) x2++;
            while (x3 < n3 && L3[x3] <= v) x3++;
            c1[t] = x1;
            c2[t] = x2;
            c3[t] = x3;
        }
        StringBuilder sb = new StringBuilder();
        for (int t = 0; t < q; t++) {
            int p1 = in.nextInt(), p2 = in.nextInt(), p3 = in.nextInt(), k = in.nextInt();
            // first true: the smallest index with (picked times <= G[index]) >= k; N - 1 is always true
            int lo = 0, hi = N - 1, ans = N - 1;
            while (lo <= hi) {
                int mid = lo + (hi - lo) / 2;
                int have = Math.min(p1, c1[mid]) + Math.min(p2, c2[mid]) + Math.min(p3, c3[mid]);
                if (have >= k) {   // viz: probe
                    ans = mid;
                    hi = mid - 1;
                } else {
                    lo = mid + 1;
                }
            }
            sb.append(G[ans]).append('\n');   // viz: answer
        }
        System.out.print(sb);
    }
}

// Reads tokens fast. You only call in.next() / in.nextInt().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
