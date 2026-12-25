import java.io.*;
import java.util.*;

public class Main {
    // Return {rooms with a packet, final room}.
    static int[] trolleyRun(int n, String commands) {
        boolean[] packet = new boolean[n + 1];
        int room = 1, step = 1, total = 0;
        for (int i = 0; i < commands.length(); i++) {
            char cmd = commands.charAt(i);
            if (cmd == 'T') {  // viz: act
                step = -step;
            } else if (cmd == 'D') {
                packet[room] = !packet[room];
                total += packet[room] ? 1 : -1;
            } else if (n > 1) {
                if (room + step < 1 || room + step > n) step = -step;
                room += step;
            }
        }
        return new int[] {total, room};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String commands = in.next();
        int[] answer = trolleyRun(n, commands);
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
