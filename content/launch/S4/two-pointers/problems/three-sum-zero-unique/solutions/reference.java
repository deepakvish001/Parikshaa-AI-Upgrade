import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long[] d = new long[n];   // long[]: Arrays.sort on it has no bad worst case
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        Arrays.sort(d);           // the changes, smallest first
        int count = 0;
        StringBuilder lines = new StringBuilder();
        for (int i = 0; i + 2 < n; i++) {
            if (i > 0 && d[i] == d[i - 1]) continue;   // this value was already the smallest of a triplet
            int l = i + 1, r = n - 1;
            while (l < r) {
                long s = d[i] + d[l] + d[r];
                if (s < 0) {
                    l++;   // viz: up
                } else if (s > 0) {
                    r--;   // viz: down
                } else {
                    count++;
                    lines.append(d[i]).append(' ').append(d[l]).append(' ').append(d[r]).append('\n');   // viz: hit
                    l++;
                    r--;
                    while (l < r && d[l] == d[l - 1]) l++;
                    while (l < r && d[r] == d[r + 1]) r--;
                }
            }
        }
        System.out.print(count + "\n" + lines);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
