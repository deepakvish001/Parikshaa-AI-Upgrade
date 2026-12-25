import java.io.*;
import java.util.*;

public class Main {
    // step i adds the station i + 3 between a[i] and b[i]. Return the totals for the stations 3..n+2.
    static long[] unrelatedPassengers(int n, int[] a, int[] b, int[] w) {
        int size = n + 2;
        int[] after = new int[size + 1], before = new int[size + 1];  // first list forwards, second backwards
        long[] people = new long[size + 1];
        after[1] = 2;
        before[2] = 1;
        for (int i = 0; i < n; i++) {
            int fresh = i + 3;
            people[fresh] = w[i];
            after[fresh] = after[a[i]];
            after[a[i]] = fresh;
            before[fresh] = before[b[i]];
            before[b[i]] = fresh;  // viz: put
        }
        int[] place = new int[size + 1];
        long[] earlier = new long[size + 1], tree = new long[size + 1], total = new long[size + 1];
        long run = 0, seen = 0;
        for (int v = 2, i = size; v != 0; v = before[v]) {
            place[v] = i--;
            run += people[v];
        }
        for (int v = 2; v != 0; v = before[v]) {
            run -= people[v];
            earlier[v] = run;  // passengers before v in the second list
        }
        for (int v = 1; v != 0; v = after[v]) {
            long both = 0;  // passengers before v in both lists
            for (int i = place[v]; i > 0; i &= i - 1) both += tree[i];
            total[v] = seen + earlier[v] - 2 * both;
            for (int i = place[v]; i <= size; i += i & -i) tree[i] += people[v];
            seen += people[v];
        }
        return Arrays.copyOfRange(total, 3, size + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], b = new int[n], w = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
            w[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (long x : unrelatedPassengers(n, a, b, w)) text.append(x).append('\n');
        System.out.print(text);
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
