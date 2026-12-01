import java.io.*;
import java.util.*;

public class Main {
    // Compare every score after box 0 with the first score. Only a strictly bigger score counts.
    static int countBeatsFirst(int[] a) {
        int n = a.length;
        int first = a[0];
        int count = 0;
        for (int i = 1; i < n; i++) {
            if (a[i] > first) {  // viz: look
                count++;  // viz: beat
            }
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        System.out.println(countBeatsFirst(a));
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
