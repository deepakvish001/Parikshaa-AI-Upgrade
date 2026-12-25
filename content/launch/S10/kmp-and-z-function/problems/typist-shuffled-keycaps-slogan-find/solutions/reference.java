import java.io.*;
import java.util.*;

public class Main {
    static int[] codes(String s) {
        int[] out = new int[s.length()];
        int[] last = new int[26];
        Arrays.fill(last, -1);
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch <= '9') {
                out[i] = -1 - (ch - '0');
            } else {
                int c = ch - 'a';
                out[i] = last[c] < 0 ? 0 : i - last[c];
                last[c] = i;
            }
        }
        return out;
    }

    // Return {number of places, 1-based start of the first one or -1}.
    static int[] findSlogan(String p, String t) {
        int[] pat = codes(p), text = codes(t);
        int m = pat.length;
        int[] fail = new int[m + 1];
        int k = 0;
        for (int i = 1; i < m; i++) {
            int v = pat[i];
            while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
            if (pat[k] == (v <= k ? v : 0)) k++;
            fail[i + 1] = k;
        }
        int total = 0, first = -1;
        k = 0;
        for (int i = 0; i < text.length; i++) {
            int v = text[i];  // viz: read
            while (k > 0 && pat[k] != (v <= k ? v : 0)) k = fail[k];
            if (pat[k] == (v <= k ? v : 0)) k++;
            if (k == m) {
                total++;
                if (first < 0) first = i - m + 2;
                k = fail[k];
            }
        }
        return new int[] {total, first};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String p = in.next();
        String t = in.next();
        int[] answer = findSlogan(p, t);
        System.out.println(answer[0] + " " + answer[1]);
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
