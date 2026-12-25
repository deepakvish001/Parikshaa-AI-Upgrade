import java.io.*;
import java.util.*;

public class Main {
    // Return the codes of the shelves numbered in wanted (from 1).
    static int[] shelfCodes(int m, int p, int q, int a, int b, long[] wanted) {
        int[] first = new int[m * m];
        Arrays.fill(first, -1);
        int[] codes = new int[m * m + 1];
        int size = 0, x = a, y = b;
        while (first[x * m + y] < 0) {
            first[x * m + y] = size;
            codes[size++] = x;  // viz: shelf
            int z = (p * y + q * x) % m;
            x = y;
            y = z;
        }
        long start = first[x * m + y], period = size - start;
        int[] out = new int[wanted.length];
        for (int k = 0; k < wanted.length; k++) {
            long i = wanted[k] - 1;
            if (i >= size) i = start + (i - start) % period;
            out[k] = codes[(int) i];
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), p = in.nextInt(), q = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int t = in.nextInt();
        long[] wanted = new long[t];
        for (int i = 0; i < t; i++) wanted[i] = in.nextLong();
        StringBuilder text = new StringBuilder();
        for (int code : shelfCodes(m, p, q, a, b, wanted)) text.append(code).append(' ');
        System.out.println(text.toString().trim());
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
