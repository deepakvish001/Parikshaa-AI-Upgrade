import java.io.*;
import java.util.*;

public class Main {
    // The fixed order of the categories: it breaks ties between equal counts.
    static final String[] CATS = {"misread", "edge-case", "overflow", "algorithm", "typo"};

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] cnt = new int[5];
        int bestDay = 0;
        String latest = "";
        for (int k = 0; k < n; k++) {
            int day = in.nextInt();
            String id = in.next();
            String cat = in.next();
            int c = 0;
            while (!CATS[c].equals(cat)) c++;
            if (day >= bestDay) {  // >=: on the same day, the line written later is the more recent one
                bestDay = day;
                latest = cat;
            }
            cnt[c]++;  // viz: count
        }
        // Most frequent first; on equal counts the smaller position in CATS comes first.
        Integer[] order = {0, 1, 2, 3, 4};
        Arrays.sort(order, (a, b) -> cnt[a] != cnt[b] ? Integer.compare(cnt[b], cnt[a]) : Integer.compare(a, b));
        StringBuilder out = new StringBuilder();
        for (int c : order) {
            if (cnt[c] > 0) {  // a category with no mistakes is not printed
                out.append(CATS[c]).append(' ').append(cnt[c]).append('\n');  // viz: line
            }
        }
        out.append(latest).append('\n');
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.nextLong() / in.next().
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
