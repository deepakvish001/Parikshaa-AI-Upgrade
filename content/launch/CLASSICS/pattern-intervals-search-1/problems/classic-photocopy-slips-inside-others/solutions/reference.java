import java.io.*;
import java.util.*;

public class Main {
    // left[i], right[i] are the pages of one slip. Return the slips that stay, by first page.
    static List<int[]> keptSlips(int[] left, int[] right) {
        int[][] slips = new int[left.length][];
        for (int i = 0; i < left.length; i++) slips[i] = new int[] {left[i], right[i]};
        Arrays.sort(slips, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
        List<int[]> kept = new ArrayList<>();
        int far = 0;
        for (int at = 0; at < slips.length; at++) {
            if (slips[at][1] > far) {  // viz: look
                kept.add(slips[at]);
                far = slips[at][1];
            }
        }
        return kept;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] left = new int[n];
        int[] right = new int[n];
        for (int i = 0; i < n; i++) {
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        List<int[]> kept = keptSlips(left, right);
        StringBuilder out = new StringBuilder();
        out.append(kept.size()).append('\n');
        for (int[] s : kept) out.append(s[0]).append(' ').append(s[1]).append('\n');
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
