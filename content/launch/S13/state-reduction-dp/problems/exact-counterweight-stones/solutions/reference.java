import java.io.*;
import java.util.*;

public class Main {
    static final long NONE = Long.MIN_VALUE / 4;

    // up to most stones of weight w go out (down) or come in
    static long[] moved(long[] best, int w, long gain, long most, boolean down) {
        int size = best.length;
        long[] after = new long[size], key = new long[size];
        int[] wait = new int[size];
        Arrays.fill(after, NONE);
        for (int begin = 0; begin < Math.min(w, size); begin++) {
            int head = 0, tail = 0, x = down ? size - 1 - begin : begin;
            for (int turn = 0; x >= 0 && x < size; turn++, x += down ? -w : w) {
                if (best[x] != NONE) {
                    key[turn] = best[x] - turn * gain;
                    while (tail > head && key[wait[tail - 1]] <= key[turn]) tail--;
                    wait[tail++] = turn;
                }
                if (head < tail && wait[head] < turn - most) head++;
                if (head < tail) after[x] = key[wait[head]] + turn * gain;
            }
        }
        return after;
    }

    // Return the largest strength of stones that weigh exactly target, or -1.
    static long bestCounterweight(long target, int[] weight, int[] strength, long[] stock) {
        int n = weight.length, widest = 0;
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            order[i] = i;
            widest = Math.max(widest, weight[i]);
        }
        Arrays.sort(order, (i, j) -> strength[j] * weight[i] - strength[i] * weight[j]);
        long rest = target, total = 0;
        long[] taken = new long[n];
        int edge = n;  // place in the order of the first kind that is not used up
        for (int t = 0; t < n && edge == n; t++) {
            int i = order[t];
            taken[i] = Math.min(stock[i], rest / weight[i]);
            rest -= taken[i] * weight[i];
            total += taken[i] * strength[i];
            if (taken[i] < stock[i]) edge = t;
        }
        if (edge == n) return rest == 0 ? total : -1;
        long reach = 2 * widest - 1;
        int low = widest * widest, goal = low + (int) rest;
        long[] best = new long[goal + 1];
        Arrays.fill(best, NONE);
        best[low] = 0;
        for (int t = 0; t < n; t++) {
            int i = order[t];
            long out = Math.min(taken[i], reach), left = Math.min(stock[i] - taken[i], reach);
            if (out > 0) {
                best = moved(best, weight[i], -strength[i], out, true);  // viz: out
            }
            if (t >= edge && left > 0) {
                best = moved(best, weight[i], strength[i], left, false);  // viz: add
            }
        }
        return best[goal] == NONE ? -1 : total + best[goal];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long target = in.nextLong();
        int[] weight = new int[n], strength = new int[n];
        long[] stock = new long[n];
        for (int i = 0; i < n; i++) {
            weight[i] = in.nextInt();
            strength[i] = in.nextInt();
            stock[i] = in.nextLong();
        }
        System.out.println(bestCounterweight(target, weight, strength, stock));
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
