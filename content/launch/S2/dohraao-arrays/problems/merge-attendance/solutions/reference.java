import java.io.*;
import java.util.*;

public class Main {
    // a and b are increasing with no repeats. Return every roll number of either list, increasing, each once.
    static ArrayList<Integer> mergeLists(int[] a, int[] b) {
        int i = 0;
        int j = 0;
        ArrayList<Integer> merged = new ArrayList<>();
        while (i < a.length && j < b.length) {
            if (a[i] < b[j]) {
                merged.add(a[i]);  // viz: take-a
                i++;
            } else if (a[i] > b[j]) {
                merged.add(b[j]);  // viz: take-b
                j++;
            } else {
                merged.add(a[i]);  // viz: both
                i++;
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
        int[] a = new int[n];
        int[] b = new int[m];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int j = 0; j < m; j++) b[j] = in.nextInt();
        ArrayList<Integer> merged = mergeLists(a, b);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < merged.size(); k++) {
            if (k > 0) out.append(' ');
            out.append(merged.get(k));
        }
        System.out.println(out);
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
