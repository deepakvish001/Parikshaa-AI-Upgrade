import java.io.*;
import java.util.*;

public class Main {
    // marks[k] = line[k] XOR line[k + 1]. Return the n tokens.
    static int[] restoreLine(int n, int[] marks) {
        int first = 0;
        for (int token = 1; token <= n; token++) first ^= token;
        for (int k = 1; k < n - 1; k += 2) {
            first ^= marks[k];  // viz: skip
        }
        int[] line = new int[n];
        line[0] = first;
        for (int k = 0; k < n - 1; k++) {
            line[k + 1] = line[k] ^ marks[k];  // viz: next
        }
        return line;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n - 1];
        for (int i = 0; i < n - 1; i++) marks[i] = in.nextInt();
        int[] line = restoreLine(n, marks);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(line[i]).append(i + 1 < n ? ' ' : '\n');
        System.out.print(out);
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
