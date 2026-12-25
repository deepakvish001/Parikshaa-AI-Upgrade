import java.io.*;
import java.util.*;

public class Main {
    // Return the runs of length k that occur twice or more, in order of first appearance.
    static List<String> repeatedRuns(String s, int k) {
        int mask = (1 << (2 * k)) - 1;
        int[] times = new int[mask + 1];
        int[] order = new int[s.length()];
        int[] starts = new int[s.length()];
        int size = 0, code = 0;
        for (int i = 0; i < s.length(); i++) {
            char letter = s.charAt(i);
            int v = letter == 'R' ? 0 : letter == 'G' ? 1 : letter == 'B' ? 2 : 3;
            code = ((code << 2) | v) & mask;
            if (i >= k - 1) {
                times[code]++;  // viz: count
                if (times[code] == 1) {
                    order[size] = code;
                    starts[size++] = i - k + 1;
                }
            }
        }
        List<String> found = new ArrayList<>();
        for (int j = 0; j < size; j++)
            if (times[order[j]] > 1) found.add(s.substring(starts[j], starts[j] + k));
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        int k = in.nextInt();
        List<String> found = repeatedRuns(in.next(), k);
        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (String piece : found) out.append(piece).append('\n');
        System.out.print(out);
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
