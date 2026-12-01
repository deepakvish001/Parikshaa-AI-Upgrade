import java.io.*;
import java.util.*;

public class Main {
    // The stack method is right, but the total is an int: 10^5 equal masts give 5000050000 stretches.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] stH = new int[n], stC = new int[n];
        int top = 0, total = 0;
        for (int i = 0; i < n; i++) {
            int x = in.nextInt();
            while (top > 0 && stH[top - 1] < x) top--;
            if (top > 0 && stH[top - 1] == x) stC[top - 1]++;
            else {
                stH[top] = x;
                stC[top] = 1;
                top++;
            }
            total += stC[top - 1];
        }
        System.out.println(total);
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
