import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        // last[c] = the last position where letter c appears
        int[] last = new int[26];
        for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> sizes = new ArrayList<>();
        int start = 0;   // where the current part begins
        int reach = 0;   // the current part must go at least up to here
        for (int i = 0; i < n; i++) {
            reach = Math.max(reach, last[s.charAt(i) - 'a']);   // viz: reach
            if (i == reach) {
                // no letter of s[start..i] appears after i: cut here
                sizes.add(reach - start + 1);   // viz: cut
                start = i + 1;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(sizes.size()).append('\n');
        for (int k = 0; k < sizes.size(); k++) {
            if (k > 0) out.append(' ');
            out.append(sizes.get(k));
        }
        out.append('\n');
        System.out.print(out);
    }
}

// Reads numbers and words fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
