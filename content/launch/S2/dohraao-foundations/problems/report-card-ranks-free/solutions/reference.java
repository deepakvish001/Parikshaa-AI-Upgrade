import java.io.*;
import java.util.*;

public class Main {
    static final int MAX_MARK = 100;

    static int[] ranksOf(int[] marks) {
        // cnt[v]: how many students got exactly v marks.
        int[] cnt = new int[MAX_MARK + 2];
        for (int k = 0; k < marks.length; k++) {
            cnt[marks[k]] += 1;  // viz: count
        }
        // more[v]: how many students got more than v marks (a suffix sum of cnt).
        int[] more = new int[MAX_MARK + 2];
        for (int v = MAX_MARK - 1; v >= 0; v--) {
            more[v] = more[v + 1] + cnt[v + 1];
        }
        // Rank = 1 + the number of students with strictly more marks.
        int[] ranks = new int[marks.length];
        for (int k = 0; k < marks.length; k++) {
            ranks[k] = 1 + more[marks[k]];  // viz: rank
        }
        return ranks;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int k = 0; k < n; k++) marks[k] = in.nextInt();
        int[] ranks = ranksOf(marks);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(ranks[k]);
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
