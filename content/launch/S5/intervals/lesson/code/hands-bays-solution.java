import java.io.*;
import java.util.*;

public class Main {
    // The fewest charging bays for buses [s, e), and the first minute that many are in use.
    // Events {time, change}: sort by time, then -1 before +1, and sweep: O(n log n).
    static int[] bays(int[][] buses) {
        int n = buses.length;
        int[][] ev = new int[2 * n][];
        for (int i = 0; i < n; i++) {
            ev[2 * i] = new int[]{buses[i][0], +1};
            ev[2 * i + 1] = new int[]{buses[i][1], -1};
        }
        Arrays.sort(ev, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        int cur = 0, best = 0, at = 0;
        for (int[] x : ev) {
            cur += x[1];
            if (cur > best) {
                best = cur;
                at = x[0];
            }
        }
        return new int[]{best, at};
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int[][] buses = new int[n][2];
        for (int i = 0; i < n; i++) {
            buses[i][0] = readInt(in);
            buses[i][1] = readInt(in);
        }
        int[] r = bays(buses);
        System.out.println(r[0] + " " + r[1]);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != '-' && (c < '0' || c > '9')) c = in.read();
        boolean neg = c == '-';
        if (neg) c = in.read();
        int x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return neg ? -x : x;
    }
}
