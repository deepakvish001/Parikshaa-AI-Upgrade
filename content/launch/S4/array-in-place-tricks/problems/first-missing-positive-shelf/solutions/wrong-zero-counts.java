import java.io.*;
import java.util.*;

public class Main {
    // Bug: treats 0 as a positive label. It puts each value v in 0..n-1 at index v and prints the first
    // index i with a[i] != i, the smallest missing number from 0. When 0 is not a label it prints 0.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        for (int i = 0; i < n; i++) {
            while (a[i] >= 0 && a[i] < n && a[a[i]] != a[i]) {
                int v = a[i];
                a[i] = a[v];
                a[v] = v;
            }
        }
        int ans = n;
        for (int i = 0; i < n; i++) {
            if (a[i] != i) {
                ans = i;
                break;
            }
        }
        System.out.println(ans);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
