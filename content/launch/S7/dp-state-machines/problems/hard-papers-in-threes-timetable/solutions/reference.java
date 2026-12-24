import java.io.*;
import java.util.*;

public class Main {
    static int countTimetables(int n) {
        long mod = 1000000007L;
        long[] soft = {1, 0, 0};
        long[] hard = {0, 0, 0};
        for (int day = 0; day < n; day++) {
            long[] newSoft = new long[3];
            long[] newHard = new long[3];
            for (int k = 0; k < 3; k++) {
                newSoft[k] = 2 * (soft[k] + hard[k]) % mod;
                newHard[k] = soft[(k + 2) % 3];
            }
            soft = newSoft; hard = newHard;  // viz: day
        }
        return (int) ((soft[0] + hard[0]) % mod);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        System.out.println(countTimetables(in.nextInt()));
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
