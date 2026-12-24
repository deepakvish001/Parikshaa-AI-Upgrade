import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest taps for each friend, in input order.
    static int[] fewestTaps(int n, String[] names, int[] calls) {
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        java.util.Arrays.sort(order, (x, y) -> calls[x] != calls[y] ? Integer.compare(calls[y], calls[x]) : names[x].compareTo(names[y]));
        java.util.HashMap<String, Integer> seen = new java.util.HashMap<>();
        int[] taps = new int[n];
        for (int i : order) {
            int best = names[i].length() + 1;
            for (int length = 1; length <= names[i].length(); length++) {
                int place = seen.merge(names[i].substring(0, length), 1, Integer::sum);
                if (place <= 3) best = Math.min(best, length + place);
            }
            taps[i] = best;  // viz: friend
        }
        return taps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        int[] calls = new int[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            calls[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int taps : fewestTaps(n, names, calls)) out.append(taps).append(' ');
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
