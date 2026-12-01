import java.io.*;
import java.util.*;

public class Main {
    // Wrong: Johnson's order, but the two clocks are ints. Three orders of 10^9 minutes already
    // pass 2147483647, and the clocks wrap around to negative numbers.
    static int fastestFinish(int[] printTime, int[] packTime) {
        int n = printTime.length;
        List<Integer> front = new ArrayList<>(), back = new ArrayList<>();
        for (int i = 0; i < n; i++) (printTime[i] < packTime[i] ? front : back).add(i);
        front.sort((x, y) -> Integer.compare(printTime[x], printTime[y]));
        back.sort((x, y) -> Integer.compare(packTime[y], packTime[x]));
        front.addAll(back);
        int printer = 0, packer = 0;
        for (int i : front) {
            printer += printTime[i];
            packer = Math.max(packer, printer) + packTime[i];
        }
        return packer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int[] printTime = new int[n], packTime = new int[n];
            for (int i = 0; i < n; i++) {
                printTime[i] = in.nextInt();
                packTime[i] = in.nextInt();
            }
            out.append(fastestFinish(printTime, packTime)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
