import java.io.*;
import java.util.*;

public class Main {
    // s is a string of 0 and 1. Return the places (from 1) of a smallest set of turns, or null if impossible.
    static List<Integer> frameTurns(String s, int k) {
        int n = s.length();
        int g = n, b = k;
        while (b != 0) {
            int rest = g % b;
            g = b;
            b = rest;
        }
        int size = n / g;
        int[] x = new int[n];
        int[] ones = new int[g];
        int[] flip = new int[g];
        for (int r = 0; r < g; r++) {
            int j = r, value = 0;
            for (int step = 0; step < size; step++) {
                x[j] = value;
                j = (j + k) % n;
                value ^= (s.charAt(j) - '0') ^ (s.charAt((j + n - 1) % n) - '0');  // viz: walk
            }
            if (value != 0) return null;
        }
        int parity = s.charAt(0) - '0';
        for (int u = 0; u < k; u++) parity ^= x[(n - u) % n];
        int odd = (k / g) % 2;
        if (odd == 0 && parity != 0) return null;
        for (int i = 0; i < n; i++) ones[i % g] += x[i];
        int chosen = 0, cheapest = 0;
        for (int r = 0; r < g; r++) {
            flip[r] = 2 * ones[r] > size ? 1 : 0;  // viz: pick
            chosen ^= flip[r];
            if (Math.abs(size - 2 * ones[r]) < Math.abs(size - 2 * ones[cheapest])) cheapest = r;
        }
        if (odd == 1 && chosen != parity) flip[cheapest] ^= 1;
        List<Integer> places = new ArrayList<>();
        for (int i = 0; i < n; i++)
            if ((x[i] ^ flip[i % g]) == 1) places.add(i + 1);
        return places;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int cases = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (cases-- > 0) {
            in.nextInt();
            int k = in.nextInt();
            List<Integer> places = frameTurns(in.next(), k);
            if (places == null) {
                out.append("-1\n");
                continue;
            }
            out.append(places.size());
            for (int p : places) out.append(' ').append(p);
            out.append('\n');
        }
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
