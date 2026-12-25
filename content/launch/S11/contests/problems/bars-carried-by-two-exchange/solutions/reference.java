import java.io.*;
import java.util.*;

public class Main {
    // a has n weights. Return the weights of the lightest-front row.
    static int[] lightestRow(int n, int limit, int[] a) {
        int low = a[0];
        for (int x : a) low = Math.min(low, x);
        int count = 0;
        for (int x : a) if (x <= limit - low) count++;
        int[] movable = new int[count];
        int at = 0;
        for (int x : a) if (x <= limit - low) movable[at++] = x;
        Arrays.sort(movable);
        int[] row = new int[n];
        int used = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] <= limit - low) {
                row[i] = movable[used++];  // viz: put
            } else {
                row[i] = a[i];  // viz: keep
            }
        }
        return row;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int limit = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] row = lightestRow(n, limit, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(row[i]).append(i + 1 < n ? " " : "\n");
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
