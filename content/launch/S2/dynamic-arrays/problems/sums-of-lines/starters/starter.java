import java.io.*;
import java.util.*;

public class Main {
    // Return a NEW list with the numbers written on one line. An empty line gives an empty list.
    // Tip: new StringTokenizer(line), then while (st.hasMoreTokens()) ...
    static ArrayList<Long> parseLine(String line) {
        ArrayList<Long> nums = new ArrayList<>();
        // TODO: your code here
        return nums;
    }

    // Return the sum of the list. Think about how big it can get.
    static long sumOf(ArrayList<Long> nums) {
        // TODO: your code here
        return 0;
    }

    // Return the line number (counted from 1) of the largest sum; the first one on a tie.
    static int bestLine(ArrayList<Long> sums) {
        // TODO: your code here
        return 1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        ArrayList<Long> sums = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        for (int k = 1; k <= t; k++) {
            String line = in.line();
            ArrayList<Long> nums = parseLine(line);
            long total = sumOf(nums);
            sums.add(total);
            out.append(nums.size()).append(' ').append(total).append('\n');
        }
        out.append(bestLine(sums)).append('\n');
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
