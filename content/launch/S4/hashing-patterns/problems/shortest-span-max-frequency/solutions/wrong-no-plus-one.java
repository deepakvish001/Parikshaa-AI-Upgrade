import java.io.*;
import java.util.*;

// Mistake: the span from position f to position l has l - f + 1 orders, but this prints l - f.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>(), first = new HashMap<>(), last = new HashMap<>();
        ArrayList<Integer> order = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            if (!first.containsKey(x)) { first.put(x, i); order.add(x); }
            last.put(x, i);
            cnt.merge(x, 1, Integer::sum);
        }
        int top = 0;
        for (int c : cnt.values()) top = Math.max(top, c);
        int bestLen = Integer.MAX_VALUE, bestStart = 0;
        for (int x : order) {
            if (cnt.get(x) == top) {
                int length = last.get(x) - first.get(x);
                if (length < bestLen) {
                    bestLen = length;
                    bestStart = first.get(x) + 1;
                }
            }
        }
        System.out.println(bestLen + " " + bestStart);
    }
}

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
