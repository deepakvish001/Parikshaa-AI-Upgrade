import java.io.*;
import java.util.*;

public class Main {
    static final int START = 213, PERIOD = 36, TABLE = 500;
    static int[] number = new int[TABLE];

    static void build() {
        for (int n = 0; n < TABLE; n++) {
            boolean[] reach = new boolean[256];
            for (int m = n - 4; m <= n - 3; m++)
                for (int a = 0; 2 * a <= m; a++) reach[number[a] ^ number[m - a]] = true;
            int value = 0;
            while (reach[value]) value++;
            number[n] = value;
        }
    }

    static int grundy(long n) {
        return n < TABLE ? number[(int) n] : number[(int) (START + (n - START) % PERIOD)];
    }

    // how many a in 0..m have grundy(a) ^ grundy(m - a) == need
    static long ways(long m, int need) {
        long total = 0;
        if (m < 2 * START) {
            for (int a = 0; a <= m; a++) if ((number[a] ^ number[(int) m - a]) == need) total++;
            return total;
        }
        for (int a = 0; a < START; a++) if ((number[a] ^ grundy(m - a)) == need) total++;
        total *= 2;
        long room = m - 2 * START;
        for (int j = 0; j < PERIOD && j <= room; j++)
            if ((number[START + j] ^ grundy(m - START - j)) == need) total += (room - j) / PERIOD + 1;
        return total;
    }

    static long winningPulls(long[] trains) {
        build();
        int everything = 0;
        for (long n : trains) everything ^= grundy(n);
        long total = 0;
        for (long n : trains) {
            int need = everything ^ grundy(n);
            for (int cut = 3; cut <= 4; cut++)
                if (n >= cut) total += ways(n - cut, need);  // viz: pull
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int k = in.nextInt();
        long[] trains = new long[k];
        for (int i = 0; i < k; i++) trains[i] = in.nextLong();
        System.out.println(winningPulls(trains));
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
