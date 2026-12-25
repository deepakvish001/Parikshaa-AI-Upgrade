import java.io.*;
import java.util.*;

public class Main {
    // codes are strings over the first k letters. Return the new code, or "-".
    static String freeCode(int k, String[] codes) {
        int total = 1;
        for (String code : codes) total += code.length();
        int[][] children = new int[total][];
        children[0] = new int[k];
        boolean[] ends = new boolean[total];
        int nodes = 1;
        for (String code : codes) {
            int node = 0;
            for (int i = 0; i < code.length(); i++) {
                int c = code.charAt(i) - 'a';
                if (children[node][c] == 0) {
                    children[nodes] = new int[k];
                    children[node][c] = nodes++;
                }
                node = children[node][c];
            }
            ends[node] = true;
        }
        int[] queued = new int[total];
        int[] from = new int[total];
        char[] letter = new char[total];
        int tail = 1;
        for (int head = 0; head < tail; head++) {
            int node = queued[head];
            for (int c = 0; c < k; c++) {
                int child = children[node][c];
                if (child == 0) {
                    StringBuilder path = new StringBuilder();
                    path.append((char) ('a' + c));  // viz: found
                    for (int at = head; at > 0; at = from[at]) path.append(letter[at]);
                    return path.reverse().toString();
                }
                if (!ends[child]) {
                    queued[tail] = child;  // viz: push
                    from[tail] = head;
                    letter[tail++] = (char) ('a' + c);
                }
            }
        }
        return "-";
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        String[] codes = new String[n];
        for (int i = 0; i < n; i++) codes[i] = in.next();
        System.out.println(freeCode(k, codes));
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
