import java.io.*;
import java.util.*;

public class Main {
    static long[] s;

    // Rule 2: the higher current strength wins; on equal strength the larger number wins.
    static boolean beats(int a, int b) {
        return s[a] > s[b] || (s[a] == s[b] && a > b);
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int k = (int) readLong(in);
        int n = 1 << k;
        s = new long[n + 1];
        for (int i = 1; i <= n; i++) s[i] = readLong(in);
        int[] alive = new int[n];
        for (int i = 0; i < n; i++) alive[i] = i + 1;
        int size = n;
        StringBuilder rounds = new StringBuilder();
        while (size > 1) {
            int[] nxt = new int[size / 2];
            for (int i = 0; i < size; i += 2) {
                int a = alive[i], b = alive[i + 1];
                int w = beats(a, b) ? a : b;
                int l = (w == a) ? b : a;
                s[w] -= s[l] / 2;
                nxt[i / 2] = w;                                                // viz: match
            }
            alive = nxt;
            size /= 2;
            for (int i = 0; i < size; i++) {
                if (i > 0) rounds.append(' ');
                rounds.append(alive[i]);
            }
            rounds.append('\n');                                               // viz: round
        }
        StringBuilder out = new StringBuilder();
        out.append(alive[0]).append(' ').append(s[alive[0]]).append('\n');     // viz: answer
        out.append(rounds);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        long r = 0;
        while (c >= '0' && c <= '9') {
            r = r * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -r : r;
    }
}
