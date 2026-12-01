import java.io.*;
import java.util.*;

public class Main {
    // Two indices, one per log. Always write the earlier line; on equal times the first log goes first.
    static ArrayList<String> mergeLogs(String[] a, String[] b) {
        ArrayList<String> merged = new ArrayList<>();
        int i = 0, j = 0;
        while (i < a.length && j < b.length) {
            String ta = a[i].substring(0, 5);  // substring(start, end): end not included
            String tb = b[j].substring(0, 5);
            if (ta.compareTo(tb) <= 0) {
                merged.add(a[i]);  // viz: take-a
                i++;
            } else {
                merged.add(b[j]);  // viz: take-b
                j++;
            }
        }
        while (i < a.length) {
            merged.add(a[i]);  // viz: rest-a
            i++;
        }
        while (j < b.length) {
            merged.add(b[j]);  // viz: rest-b
            j++;
        }
        return merged;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        String[] a = new String[n];
        String[] b = new String[m];
        for (int k = 0; k < n; k++) a[k] = in.nextLine();
        for (int k = 0; k < m; k++) b[k] = in.nextLine();
        StringBuilder out = new StringBuilder();
        for (String s : mergeLogs(a, b)) out.append(s).append('\n');
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
