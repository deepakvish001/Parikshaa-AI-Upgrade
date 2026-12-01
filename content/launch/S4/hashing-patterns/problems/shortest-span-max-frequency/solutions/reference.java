import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // For every code: its count, its first position and its last position (0-based).
        HashMap<Integer, Integer> cnt = new HashMap<>(), first = new HashMap<>(), last = new HashMap<>();
        ArrayList<Integer> order = new ArrayList<>();  // codes in order of their first position
        for (int i = 0; i < n; i++) {
            int x = a[i];
            if (!first.containsKey(x)) { first.put(x, i); order.add(x); }
            last.put(x, i);
            cnt.merge(x, 1, Integer::sum);  // viz: count
        }
        int top = 0;
        for (int c : cnt.values()) top = Math.max(top, c);
        // The shortest span with the top count for code x runs from first[x] to last[x].
        int bestLen = n + 1, bestStart = 0;
        for (int x : order) {
            if (cnt.get(x) == top) {
                int length = last.get(x) - first.get(x) + 1;
                if (length < bestLen) {  // strictly shorter: on a tie the earlier start stays
                    bestLen = length;
                    bestStart = first.get(x) + 1;  // viz: better
                }
            }
        }
        System.out.println(bestLen + " " + bestStart);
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
