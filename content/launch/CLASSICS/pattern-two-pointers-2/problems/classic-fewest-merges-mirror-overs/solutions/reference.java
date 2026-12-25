import java.io.*;
import java.util.*;

public class Main {
    // Return the fewest merges of neighbours that make runs a palindrome.
    static int fewestMerges(int[] runs) {
        int i = 0, j = runs.length - 1;
        long left = runs[i], right = runs[j];
        int merges = 0;
        while (i < j) {
            if (left == right) {  // viz: ends
                i++;
                j--;
                left = runs[i];
                right = runs[j];
            } else if (left < right) {
                left += runs[++i];
                merges++;
            } else {
                right += runs[--j];
                merges++;
            }
        }
        return merges;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] runs = new int[n];
        for (int i = 0; i < n; i++) runs[i] = in.nextInt();
        System.out.println(fewestMerges(runs));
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
