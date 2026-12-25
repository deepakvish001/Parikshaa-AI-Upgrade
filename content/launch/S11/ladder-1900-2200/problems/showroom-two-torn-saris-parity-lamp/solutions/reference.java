import java.io.*;
import java.util.*;

public class Main {
    static int hiddenA, hiddenB, limitCalls, used = 0;

    static int ask(int[] items) {
        if (++used > limitCalls) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        int c = 0;
        for (int v : items) if (v == hiddenA || v == hiddenB) c++;
        return c % 2;
    }

    // Use ask(list) and return the two torn saris, smaller first.
    static int[] findTorn(int n) {
        int bits = 0;
        while (((n - 1) >> bits) > 0) bits++;
        int x = 0;
        for (int j = 0; j < bits; j++) {
            int size = 0;
            int[] items = new int[n];
            for (int v = 1; v <= n; v++)
                if ((((v - 1) >> j) & 1) == 1) items[size++] = v;
            if (ask(Arrays.copyOf(items, size)) == 1) x |= 1 << j;
        }
        int high = 0;
        while ((x >> (high + 1)) > 0) high++;
        int first = 0;
        for (int j = 0; j < bits; j++) {
            if (j == high) continue;
            int size = 0;
            int[] half = new int[n];
            for (int v = 1; v <= n; v++)
                if ((((v - 1) >> high) & 1) == 0 && (((v - 1) >> j) & 1) == 1) half[size++] = v;
            if (ask(Arrays.copyOf(half, size)) == 1) first |= 1 << j;  // viz: bit
        }
        return new int[] {first + 1, (first ^ x) + 1};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        hiddenA = in.nextInt();
        hiddenB = in.nextInt();
        int bits = 0;
        while (((n - 1) >> bits) > 0) bits++;
        limitCalls = 2 * bits - 1;
        int[] answer = findTorn(n);
        System.out.println(answer[0] + " " + answer[1]);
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
