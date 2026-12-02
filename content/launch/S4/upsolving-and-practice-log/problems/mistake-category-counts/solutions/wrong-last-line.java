import java.io.*;
import java.util.*;

// Mistake (misread): takes the last line of the log as the most recent mistake. The log is in the
// order the lines were written, not in day order, so the most recent mistake is the largest day.
public class Main {
    static final String[] CATS = {"misread", "edge-case", "overflow", "algorithm", "typo"};

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[5];
        String latest = "";
        for (int k = 0; k < n; k++) {
            in.nextInt();
            in.next();
            String cat = in.next();
            int c = 0;
            while (!CATS[c].equals(cat)) c++;
            cnt[c]++;
            latest = cat;
        }
        Integer[] order = {0, 1, 2, 3, 4};
        Arrays.sort(order, (a, b) -> cnt[a] != cnt[b] ? Integer.compare(cnt[b], cnt[a]) : Integer.compare(a, b));
        StringBuilder out = new StringBuilder();
        for (int c : order) if (cnt[c] > 0) out.append(CATS[c]).append(' ').append(cnt[c]).append('\n');
        out.append(latest).append('\n');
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
