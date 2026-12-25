import java.io.*;
import java.util.*;

public class Main {
    static String hidden;
    static int asked;

    static int ask(List<Integer> group) {
        if (++asked > 256) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        boolean[] seen = new boolean[hidden.length() + 1];
        int kings = 0;
        for (int box : group) {
            if (!seen[box] && hidden.charAt(box - 1) == '1') kings++;
            seen[box] = true;
        }
        return kings;
    }

    // the kings of a plan with replies.length questions, added to out as 0 and 1
    static void decode(int[] replies, StringBuilder out) {
        if (replies.length == 1) {
            out.append(replies[0]);
            return;
        }
        int half = replies.length / 2, second = replies[1], extras = 0;
        int[] x = new int[half], y = new int[half];
        StringBuilder extra = new StringBuilder();
        y[0] = second;
        for (int i = 1; i < half; i++) {
            int rest = replies[2 * i] + replies[2 * i + 1] - second;
            extra.append(rest % 2);
            extras += rest % 2;
            x[i] = rest / 2;
            y[i] = replies[2 * i] - rest / 2 - rest % 2;
        }
        x[0] = replies[0] - second - extras;
        decode(x, out);
        decode(y, out);
        out.append(extra);
    }

    // Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
    static String findKings(int n) {
        List<List<Integer>> plan = new ArrayList<>();
        plan.add(new ArrayList<>(List.of(1)));
        int size = 1;
        while (size < n) {
            List<List<Integer>> bigger = new ArrayList<>();
            int rows = plan.size();
            for (int i = 0; i < rows; i++) {
                List<Integer> row = plan.get(i), first = new ArrayList<>(), other = new ArrayList<>();
                if (i == 0) {
                    for (int b = 1; b < 2 * size + rows; b++) first.add(b);
                    for (int b : row) other.add(b + size);
                } else {
                    boolean[] inside = new boolean[size + 1];
                    first.addAll(row);
                    other.addAll(row);
                    for (int b : row) {
                        first.add(b + size);
                        inside[b] = true;
                    }
                    first.add(2 * size + i);
                    for (int b = 1; b <= size; b++) if (!inside[b]) other.add(b + size);
                }
                bigger.add(first);
                bigger.add(other);
            }
            size = 2 * size + rows - 1;
            plan = bigger;
        }
        int[] replies = new int[plan.size()];
        for (int i = 0; i < replies.length; i++) {
            List<Integer> group = new ArrayList<>();
            for (int box : plan.get(i)) if (box <= n) group.add(box);
            replies[i] = ask(group);  // viz: ask
        }
        StringBuilder out = new StringBuilder();
        decode(replies, out);
        return out.substring(0, n);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        hidden = in.next();
        System.out.println(findKings(n));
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
