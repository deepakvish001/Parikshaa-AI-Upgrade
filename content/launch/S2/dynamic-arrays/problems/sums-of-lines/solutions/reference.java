import java.io.*;
import java.util.*;

public class Main {
    // A NEW list with the numbers written on one line. An empty line gives an empty list.
    static ArrayList<Long> parseLine(String line) {
        ArrayList<Long> nums = new ArrayList<>();
        StringTokenizer st = new StringTokenizer(line);
        while (st.hasMoreTokens()) nums.add(Long.parseLong(st.nextToken()));
        return nums;
    }

    // The sum of a list, in 64 bits: 10^4 numbers of 10^9 make 10^13.
    static long sumOf(ArrayList<Long> nums) {
        long total = 0;
        for (long x : nums) total += x;
        return total;
    }

    // The line number (counted from 1) of the largest sum. Strict > keeps the first one on a tie.
    // sums.get(k) > sums.get(best) unboxes both Longs, so it compares the numbers.
    static int bestLine(ArrayList<Long> sums) {
        int best = 0;
        for (int k = 1; k < sums.size(); k++) {
            if (sums.get(k) > sums.get(best)) best = k;
        }
        return best + 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        ArrayList<Long> sums = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= t; k++) {
            String line = in.line();
            ArrayList<Long> nums = parseLine(line);  // viz: parse
            long total = sumOf(nums);  // viz: total
            sums.add(total);
            out.append(nums.size()).append(' ').append(total).append('\n');
        }
        int best = bestLine(sums);  // viz: best
        out.append(best).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong(), and in.line() for a whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }

    // The next whole line, or "" when the input has ended. Call it only after the tokens of
    // the line before are used up: nextInt() read the whole first line, so line() starts on line 2.
    String line() throws IOException {
        String s = br.readLine();
        return s == null ? "" : s;
    }
}
