import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        // At most n(n-1)/2 = 4498500 shifts for n = 3000: an int is enough.
        int shifts = 0;
        for (int i = 1; i < n; i++) {
            int key = a[i];  // take stamp i out; places 0 .. i - 1 are already sorted
            int j = i - 1;
            while (j >= 0 && a[j] > key) {  // strictly larger: an equal stamp stays in front of the key
                a[j + 1] = a[j];
                shifts++;  // viz: shift
                j--;
            }
            a[j + 1] = key;  // viz: place
        }
        System.out.println(shifts);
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
