import java.io.*;
import java.util.*;

public class Main {
    static long[] labelRooms(long first, long s) {
        long edge = 10, room = first, count = 0;
        int digits = 1;
        while (edge <= first) {
            edge *= 10;
            digits++;
        }
        while (true) {
            long take = Math.min(edge - room, s / digits);
            count += take;  // viz: block
            s -= take * digits;
            if (room + take < edge) return new long[] {count, s};
            room = edge;
            edge *= 10;
            digits++;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            long first = in.nextLong();
            long s = in.nextLong();
            long[] answer = labelRooms(first, s);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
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
