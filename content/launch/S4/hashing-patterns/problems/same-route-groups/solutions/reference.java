import java.io.*;
import java.util.*;

public class Main {
    // The signature of a list of stops: the distinct stops in increasing order, each followed by
    // a space. Equal sets give equal strings, and the space keeps {1, 23} apart from {123}.
    static String signature(int[] stops) {
        Arrays.sort(stops);
        StringBuilder key = new StringBuilder();
        for (int i = 0; i < stops.length; i++) {
            if (i > 0 && stops[i] == stops[i - 1]) continue;   // a repeat of the stop before
            key.append(stops[i]).append(' ');
        }
        return key.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> groups = new HashMap<>();   // signature -> number of commuters
        int best = 0;
        for (int t = 0; t < n; t++) {
            int k = in.nextInt();
            int[] stops = new int[k];
            for (int i = 0; i < k; i++) stops[i] = in.nextInt();
            String key = signature(stops);   // viz: key
            int c = groups.merge(key, 1, Integer::sum);
            best = Math.max(best, c);   // viz: add
        }
        System.out.println(groups.size() + " " + best);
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
