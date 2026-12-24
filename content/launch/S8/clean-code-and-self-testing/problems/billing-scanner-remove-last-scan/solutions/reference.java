import java.io.*;
import java.util.*;

public class Main {
    // ops[i] is '+' or '-'; prices[i] is 0 for '-'. Return {amount, items, wrong removals}.
    static long[] billSummary(char[] ops, int[] codes, int[] prices) {
        var stacks = new HashMap<Integer, ArrayDeque<Integer>>();
        long amount = 0, items = 0, wrong = 0;
        for (int i = 0; i < ops.length; i++) {
            if (ops[i] == '+') {
                stacks.computeIfAbsent(codes[i], k -> new ArrayDeque<>()).push(prices[i]);
                amount += prices[i];  // viz: scan
                items++;
                continue;
            }
            var stack = stacks.get(codes[i]);
            if (stack == null || stack.isEmpty()) {
                wrong++;  // viz: bad
                continue;
            }
            amount -= stack.pop();  // viz: back
            items--;
        }
        return new long[] {amount, items, wrong};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[] ops = new char[n];
        int[] codes = new int[n], prices = new int[n];
        for (int i = 0; i < n; i++) {
            ops[i] = in.next().charAt(0);
            codes[i] = in.nextInt();
            if (ops[i] == '+') prices[i] = in.nextInt();
        }
        long[] result = billSummary(ops, codes, prices);
        System.out.println(result[0] + " " + result[1] + " " + result[2]);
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
