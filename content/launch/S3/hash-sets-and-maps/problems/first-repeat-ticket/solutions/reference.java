import java.io.*;
import java.util.*;

public class Main {
    // StreamTokenizer keeps numbers as double, which loses digits above 2^53 (about 9 * 10^15).
    // Tickets go up to 10^18, so this reader builds each long digit by digit.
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
        // HashSet<Long> boxes every ticket into a Long object: fine for 2 * 10^5 tickets.
        HashSet<Long> seen = new HashSet<>(2 * n);
        String answer = "NONE";
        for (int i = 1; i <= n; i++) {
            long t = readLong();                                               // viz: read
            if (seen.contains(t)) {
                answer = Long.toString(t);                                     // viz: found
                break;
            }
            seen.add(t);                                                       // viz: add
        }
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n');
        System.out.print(out);
    }
}
