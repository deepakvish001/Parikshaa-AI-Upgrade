import java.io.*;
import java.util.*;

public class Main {
    // Bug: answers a different question. It counts every ticket and prints the one scanned the
    // MOST times. In the first sample that is 4410 (3 scans), but 9027 was the first ticket to
    // come back a second time.
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static long readLong() throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }

    public static void main(String[] args) throws IOException {
        int n = (int) readLong();
        HashMap<Long, Integer> count = new HashMap<>();
        for (int i = 0; i < n; i++) count.merge(readLong(), 1, Integer::sum);
        long best = -1;
        int bestCount = 1;
        for (Map.Entry<Long, Integer> e : count.entrySet())
            if (e.getValue() > bestCount || (e.getValue() == bestCount && bestCount > 1 && e.getKey() < best)) {
                best = e.getKey();
                bestCount = e.getValue();
            }
        System.out.print((best == -1 ? "NONE" : Long.toString(best)) + "\n");
    }
}
