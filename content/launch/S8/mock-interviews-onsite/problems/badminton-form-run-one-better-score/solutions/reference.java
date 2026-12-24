import java.io.*;
import java.util.*;

public class Main {
    // Return the form run of every match.
    static int[] formRuns(int[] points) {
        int n = points.length;
        int[] run = new int[n], none = new int[n], one = new int[n], moved = new int[n];
        int a = 0, b = 0;
        for (int i = 0; i < n; i++) run[i] = i + 1;
        for (int j = n - 1; j >= 0; j--) {
            int value = points[j];
            while (b > 0 && points[one[b - 1]] < value) {
                int i = one[--b];
                run[i] = i - j;
            }
            int m = 0;
            while (a > 0 && points[none[a - 1]] < value) moved[m++] = none[--a];
            while (m > 0) one[b++] = moved[--m];
            none[a++] = j;  // viz: match
        }
        return run;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] points = new int[n];
        for (int i = 0; i < n; i++) points[i] = in.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int v : formRuns(points)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
