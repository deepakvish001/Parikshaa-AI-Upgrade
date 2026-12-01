import java.io.*;
import java.util.*;

public class Main {
    // Two stations in a row: the printer, then the packing table, both in the same order.
    // Johnson's rule: orders that print faster than they pack go first, shortest print first;
    // the others go last, longest pack first.
    static long fastestFinish(long[] printTime, long[] packTime) {
        int n = printTime.length;
        List<Integer> front = new ArrayList<>(), back = new ArrayList<>();
        for (int i = 0; i < n; i++) (printTime[i] < packTime[i] ? front : back).add(i);
        front.sort((x, y) -> Long.compare(printTime[x], printTime[y]));
        back.sort((x, y) -> Long.compare(packTime[y], packTime[x]));
        front.addAll(back);
        long printer = 0, packer = 0;
        for (int i : front) {
            long a = printTime[i], b = packTime[i];
            printer += a;  // viz: print
            packer = Math.max(packer, printer) + b;  // viz: pack
        }
        return packer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] printTime = new long[n], packTime = new long[n];
            for (int i = 0; i < n; i++) {
                printTime[i] = in.nextLong();
                packTime[i] = in.nextLong();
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
