import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int even = 0, inRange = 0, negative = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] % 2 == 0) even++;
            if (a[i] >= 10 && a[i] <= 20) inRange++;
            if (a[i] < 0) negative++;
        }
        System.out.println("even " + even + ", in 10..20 " + inRange + ", negative " + negative);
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
