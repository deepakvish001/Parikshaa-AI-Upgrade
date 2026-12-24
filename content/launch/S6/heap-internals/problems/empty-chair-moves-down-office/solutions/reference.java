import java.io.*;
import java.util.*;

public class Main {
    // years[0] is desk 1, who retires. Change the array and return the empty desk number.
    static int fillChairs(int[] years) {
        int n = years.length, i = 0;
        while (2 * i + 1 < n) {
            int c = 2 * i + 1;
            if (c + 1 < n && years[c + 1] > years[c]) c++;
            years[i] = years[c];  // viz: up
            i = c;  // viz: gap
        }
        years[i] = 0;
        return i + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] years = new int[in.nextInt()];
        for (int i = 0; i < years.length; i++) years[i] = in.nextInt();
        System.out.println(fillChairs(years));
        StringBuilder out = new StringBuilder();
        for (int v : years) out.append(v).append(' ');
        System.out.println(out.toString().trim());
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
