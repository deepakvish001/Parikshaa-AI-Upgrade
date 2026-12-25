import java.io.*;
import java.util.*;

public class Main {
    // Return one string per opening: "WIN t", "LOSE t" or "DRAW". The empty opening is "-".
    static String[] bellDuel(int k, String[] banned, String[] openings) {
        int cap = 1;
        for (String p : banned) cap += p.length();
        int[] child = new int[cap * k];
        int[] go = new int[cap * k];
        Arrays.fill(child, -1);
        boolean[] end = new boolean[cap];
        int m = 1;
        for (String p : banned) {
            int s = 0;
            for (int i = 0; i < p.length(); i++) {
                int x = p.charAt(i) - 'a';
                if (child[s * k + x] < 0) child[s * k + x] = m++;
                s = child[s * k + x];
            }
            end[s] = true;
        }
        int[] fail = new int[m];
        int[] order = new int[m];
        int filled = 1;
        for (int i = 0; i < filled; i++) {
            int s = order[i];
            end[s] |= end[fail[s]];
            for (int x = 0; x < k; x++) {
                int t = child[s * k + x], back = s > 0 ? go[fail[s] * k + x] : 0;
                if (t < 0) go[s * k + x] = back;
                else {
                    go[s * k + x] = t;
                    fail[t] = back;
                    order[filled++] = t;
                }
            }
        }
        int[] head = new int[m];
        int[] next = new int[m * k];
        Arrays.fill(head, -1);
        for (int s = 0; s < m; s++) {
            if (end[s]) continue;
            for (int x = 0; x < k; x++) {
                int t = go[s * k + x];
                next[s * k + x] = head[t];
                head[t] = s * k + x;
            }
        }
        int[] result = new int[m];
        int[] strikes = new int[m];
        int[] left = new int[m];
        int[] line = new int[m];
        Arrays.fill(left, k);
        int size = 0;
        for (int s = 0; s < m; s++) {
            if (end[s]) {
                result[s] = 1;
                line[size++] = s;
            }
        }
        for (int i = 0; i < size; i++) {
            int t = line[i];
            for (int e = head[t]; e >= 0; e = next[e]) {
                int s = e / k;
                if (result[s] != 0) continue;
                if (result[t] < 0) {
                    result[s] = 1;  // viz: settle
                } else {
                    if (--left[s] > 0) continue;
                    result[s] = -1;  // viz: lose
                }
                strikes[s] = strikes[t] + 1;
                line[size++] = s;
            }
        }
        String[] answers = new String[openings.length];
        for (int j = 0; j < openings.length; j++) {
            String o = openings[j];
            int s = 0;
            if (!o.equals("-"))
                for (int i = 0; i < o.length(); i++) s = go[s * k + o.charAt(i) - 'a'];
            if (result[s] == 0) answers[j] = "DRAW";
            else answers[j] = (result[s] > 0 ? "WIN " : "LOSE ") + strikes[s];
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt(), n = in.nextInt(), q = in.nextInt();
        String[] banned = new String[n];
        String[] openings = new String[q];
        for (int i = 0; i < n; i++) banned[i] = in.next();
        for (int i = 0; i < q; i++) openings[i] = in.next();
        System.out.println(String.join("\n", bellDuel(k, banned, openings)));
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
