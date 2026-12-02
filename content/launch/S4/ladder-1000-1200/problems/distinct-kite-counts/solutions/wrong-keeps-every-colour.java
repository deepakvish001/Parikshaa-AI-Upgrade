import java.io.*;
import java.util.*;

// Mistake: assumes every colour must stay on display, so a count is never pushed below 1. When the
// counts 1, 2, ... are all taken, a later colour stays at 1 and clashes, and its last kite is never
// counted as removed. On "kite" (4 colours, 1 kite each) it prints 0 instead of 3.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = in.next();
            int[] cnt = new int[26];
            for (int i = 0; i < s.length(); i++) cnt[s.charAt(i) - 'a']++;
            List<Integer> counts = new ArrayList<>();
            for (int i = 0; i < 26; i++)
                if (cnt[i] > 0) counts.add(cnt[i]);
            counts.sort(Collections.reverseOrder());
            Set<Integer> used = new HashSet<>();
            long removed = 0;
            for (int c : counts) {
                int keep = c;
                while (keep > 1 && used.contains(keep)) keep--;
                removed += c - keep;
                used.add(keep);
            }
            out.append(removed).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
