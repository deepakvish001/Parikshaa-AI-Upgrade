import java.io.*;
import java.util.*;

public class Main {
    // piles[p][i] = {minutes, fee per minute}, top slip first. Return the smallest total fee.
    static long leastFees(int[][][] piles) {
        ArrayList<long[]> blocks = new ArrayList<>();
        for (int[][] pile : piles) {
            ArrayList<long[]> stack = new ArrayList<>();
            for (int[] slip : pile) {
                long minutes = slip[0], rate = slip[1], inside = minutes * rate;
                while (!stack.isEmpty() && rate * stack.get(stack.size() - 1)[0] > stack.get(stack.size() - 1)[1] * minutes) {
                    long[] top = stack.remove(stack.size() - 1);
                    inside += top[2] + rate * top[0];  // viz: merge
                    minutes += top[0];
                    rate += top[1];
                }
                stack.add(new long[] {minutes, rate, inside});  // viz: push
            }
            blocks.addAll(stack);
        }
        blocks.sort((x, y) -> Long.compare(y[1] * x[0], x[1] * y[0]));
        long clock = 0, total = 0;
        for (long[] b : blocks) {
            total += b[1] * clock + b[2];  // viz: weigh
            clock += b[0];
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int[] size = {in.nextInt(), in.nextInt(), in.nextInt()};
        int[][][] piles = new int[3][][];
        for (int p = 0; p < 3; p++) {
            piles[p] = new int[size[p]][];
            for (int i = 0; i < size[p]; i++) piles[p][i] = new int[] {in.nextInt(), in.nextInt()};
        }
        System.out.println(leastFees(piles));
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
