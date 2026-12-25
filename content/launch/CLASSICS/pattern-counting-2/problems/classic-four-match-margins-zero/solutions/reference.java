import java.io.*;
import java.util.*;

public class Main {
    // Return the number of picks with a[i] + b[j] + c[k] + d[l] == 0.
    static long countChoices(int n, int[] a, int[] b, int[] c, int[] d) {
        int[] left = new int[n * n];
        int[] right = new int[n * n];
        int i = 0, j = 0;
        for (int x : a) for (int y : b) left[i++] = x + y;  // viz: store
        for (int z : c) for (int w : d) right[j++] = -z - w;  // viz: look
        Arrays.sort(left);
        Arrays.sort(right);
        long total = 0;
        i = 0;
        j = 0;
        while (i < left.length && j < right.length) {
            if (left[i] < right[j]) i++;
            else if (left[i] > right[j]) j++;
            else {
                int value = left[i];
                long p = 0, q = 0;
                while (i < left.length && left[i] == value) { i++; p++; }
                while (j < right.length && right[j] == value) { j++; q++; }
                total += p * q;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] rounds = new int[4][n];
        for (int[] round : rounds) for (int i = 0; i < n; i++) round[i] = in.nextInt();
        System.out.println(countChoices(n, rounds[0], rounds[1], rounds[2], rounds[3]));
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
