import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] votes = new int[n];
        for (int i = 0; i < n; i++) votes[i] = in.nextInt();
        // Pass 1: Boyer-Moore with 2 candidates. Ids are at least 1, so 0 means "no candidate yet".
        int c1 = 0, k1 = 0, c2 = 0, k2 = 0;
        for (int x : votes) {
            if (x == c1) {
                k1++;   // viz: match1
            } else if (x == c2) {
                k2++;   // viz: match2
            } else if (k1 == 0) {
                c1 = x; k1 = 1;   // viz: take1
            } else if (k2 == 0) {
                c2 = x; k2 = 1;   // viz: take2
            } else {
                k1--; k2--;   // viz: cancel
            }
        }
        // Pass 2: count the real votes of each candidate and keep those with more than n / 3.
        List<Integer> winners = new ArrayList<>();
        for (int c : new int[]{c1, c2}) {
            if (c != 0) {
                long real = 0;
                for (int x : votes) if (x == c) real++;
                if (3 * real > n) {
                    winners.add(c);   // viz: keep
                }
            }
        }
        Collections.sort(winners);
        StringBuilder out = new StringBuilder();
        if (winners.isEmpty()) {
            out.append(-1);
        } else {
            for (int i = 0; i < winners.size(); i++) {
                if (i > 0) out.append(' ');
                out.append(winners.get(i));
            }
        }
        System.out.println(out);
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
