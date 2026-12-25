import java.io.*;
import java.util.*;

public class Main {
    // w is the list of labels. Return the smallest risk for m = 1..n.
    static long[] trayCosts(String[] w) {
        int most = 1;
        for (String word : w) most += word.length();
        int[] first = new int[most], next = new int[most], ends = new int[most];
        char[] letter = new char[most];
        int size = 1;
        for (String word : w) {
            int node = 0;
            for (int i = 0; i < word.length(); i++) {
                char ch = word.charAt(i);
                int c = first[node];
                while (c != 0 && letter[c] != ch) c = next[c];
                if (c == 0) {
                    c = size++;
                    letter[c] = ch;
                    next[c] = first[node];
                    first[node] = c;
                }
                node = c;
            }
            ends[node]++;
        }
        long[][] cost = new long[size][];
        for (int node = size - 1; node >= 0; node--) {
            int length = ends[node];
            for (int c = first[node]; c != 0; c = next[c]) length += cost[c].length;
            long[] merged = new long[length];
            int at = ends[node];
            for (int c = first[node]; c != 0; c = next[c]) {
                System.arraycopy(cost[c], 0, merged, at, cost[c].length);
                at += cost[c].length;
                cost[c] = null;
            }
            Arrays.sort(merged);
            if (node != 0)
                for (int i = 0; i < length; i++) merged[i] += i;
            cost[node] = merged;  // viz: node
        }
        long[] answer = new long[w.length];
        long total = 0;
        for (int i = 0; i < w.length; i++) {
            total += cost[0][i];
            answer[i] = total;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] w = new String[n];
        for (int i = 0; i < n; i++) w[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (long v : trayCosts(w)) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
