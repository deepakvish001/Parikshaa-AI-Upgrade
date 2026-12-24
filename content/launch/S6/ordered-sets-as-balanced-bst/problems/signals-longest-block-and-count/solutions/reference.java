import java.io.*;
import java.util.*;

public class Main {
    static TreeSet<Integer> posts = new TreeSet<>();
    static TreeMap<Integer, Integer> count = new TreeMap<>();

    static void change(int size, int step) {
        if (count.merge(size, step, Integer::sum) == 0) count.remove(size);
    }

    // ops[i] and at[i] are one change. Return {longest, how many} after each change.
    static int[][] longestBlocks(int len, String[] ops, int[] at) {
        posts.add(0);
        posts.add(len);
        count.put(len, 1);
        int[][] answers = new int[ops.length][];
        for (int i = 0; i < ops.length; i++) {
            int x = at[i];
            int l = posts.lower(x), r = posts.higher(x);  // viz: find
            if (ops[i].equals("add")) {
                change(r - l, -1);
                change(x - l, 1);
                change(r - x, 1);
                posts.add(x);
            } else {
                change(x - l, -1);
                change(r - x, -1);
                change(r - l, 1);
                posts.remove(x);
            }
            answers[i] = new int[] {count.lastKey(), count.lastEntry().getValue()};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int len = in.nextInt(), q = in.nextInt();
        String[] ops = new String[q];
        int[] at = new int[q];
        for (int i = 0; i < q; i++) {
            ops[i] = in.next();
            at[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] pair : longestBlocks(len, ops, at)) out.append(pair[0]).append(' ').append(pair[1]).append('\n');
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
