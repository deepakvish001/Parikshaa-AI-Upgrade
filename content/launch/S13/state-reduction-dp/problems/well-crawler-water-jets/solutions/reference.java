import java.io.*;
import java.util.*;

public class Main {
    // gaps are stored as from, to, from, to, ...
    static int[] from = new int[400010], to = new int[400010];
    static int size;

    static void put(int a, int b, int base) {
        if (size > base && a <= to[size - 1] + 1) to[size - 1] = Math.max(to[size - 1], b);
        else {
            from[size] = a;
            to[size++] = b;
        }
    }

    // jets[i] lists the hit levels of one minute in increasing order. Return the fewest hauls, or -1.
    static int fewestHauls(int m, int start, int[][] jets) {
        int[] oldFrom = new int[400010], oldTo = new int[400010];
        int olds = 0, hauls = 0;
        if (start > 1) {
            oldFrom[olds] = 1;
            oldTo[olds++] = start - 1;
        }
        if (start < m) {
            oldFrom[olds] = start + 1;
            oldTo[olds++] = m;
        }
        for (int[] wet : jets) {
            size = 0;
            int j = 0;
            for (int i = 0; i < olds; i++) {
                int a = oldFrom[i] > 1 ? oldFrom[i] + 1 : 1;
                int b = oldTo[i] < m ? oldTo[i] - 1 : m;
                if (a > b) continue;
                while (j < wet.length && wet[j] < a) put(wet[j], wet[j++], 0);
                put(a, b, 0);
            }
            while (j < wet.length) put(wet[j], wet[j++], 0);
            if (size == 1 && from[0] == 1 && to[0] == m) {
                hauls++;
                size = 0;
                for (int x : wet) put(x, x, 0);
                if (size == 1 && from[0] == 1 && to[0] == m) return -1;
            }
            olds = size;  // viz: minute
            System.arraycopy(from, 0, oldFrom, 0, size);
            System.arraycopy(to, 0, oldTo, 0, size);
        }
        return hauls;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), t = in.nextInt(), start = in.nextInt();
        int[][] jets = new int[t][];
        for (int i = 0; i < t; i++) {
            jets[i] = new int[in.nextInt()];
            for (int j = 0; j < jets[i].length; j++) jets[i][j] = in.nextInt();
        }
        System.out.println(fewestHauls(m, start, jets));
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
