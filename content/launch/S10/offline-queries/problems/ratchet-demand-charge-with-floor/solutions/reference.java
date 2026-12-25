import java.io.*;
import java.util.*;

public class Main {
    // a[i] is the load of day i + 1; question j covers days ls[j]..rs[j] with floor fs[j].
    static long[] demandBills(int[] a, int[] ls, int[] rs, int[] fs) {
        int n = a.length, q = ls.length;
        int[] head = new int[n + 1], link = new int[q], day = new int[n], load = new int[n];
        long[] run = new long[n], answer = new long[q];
        Arrays.fill(head, -1);
        for (int j = 0; j < q; j++) {
            link[j] = head[ls[j]];
            head[ls[j]] = j;
        }
        int size = 0;
        for (int l = n; l >= 1; l--) {
            int x = a[l - 1];
            while (size > 0 && load[size - 1] <= x) size--;
            int end = size > 0 ? day[size - 1] : n + 1;
            run[size] = (size > 0 ? run[size - 1] : 0) + (long) x * (end - l);
            day[size] = l;
            load[size] = x;
            size++;  // viz: push
            for (int j = head[l]; j >= 0; j = link[j]) {
                int r = rs[j], f = fs[j];
                int lo = 0, hi = size - 1;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (day[mid] <= r) hi = mid; else lo = mid + 1;
                }
                int k = lo;
                lo = 0;
                hi = size;
                while (lo < hi) {
                    int mid = (lo + hi) / 2;
                    if (load[mid] > f) lo = mid + 1; else hi = mid;
                }
                int up = lo - 1;
                if (up < 0 || day[up] > r) {
                    answer[j] = (long) f * (r - l + 1);  // viz: floor
                } else {
                    answer[j] = (long) f * (day[up] - l) + run[up] - run[k] + (long) load[k] * (r - day[k] + 1);  // viz: ask
                }
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n], ls = new int[q], rs = new int[q], fs = new int[q];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < q; i++) {
            ls[i] = in.nextInt();
            rs[i] = in.nextInt();
            fs[i] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (long x : demandBills(a, ls, rs, fs)) sb.append(x).append('\n');
        System.out.print(sb);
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
