import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];          // n boxes, index 0 to n - 1
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(marks[i]).append(i + 1 < n ? ' ' : '\n');
        out.append("first ").append(marks[0]).append(", last ").append(marks[n - 1]).append('\n');
        System.out.print(out);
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
