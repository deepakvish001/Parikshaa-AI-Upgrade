import java.io.*;
import java.util.*;

public class Main {
    // ops[i] and t[i] are one request. Return the answers of the "ask" requests.
    static List<Integer> nextTrains(String[] ops, int[] t) {
        TreeSet<Integer> times = new TreeSet<>();
        List<Integer> answers = new ArrayList<>();
        for (int i = 0; i < ops.length; i++) {
            if (ops[i].equals("add")) times.add(t[i]);
            else if (ops[i].equals("cancel")) times.remove(t[i]);
            else if (times.isEmpty()) answers.add(-1);
            else {
                Integer next = times.ceiling(t[i]);  // viz: look
                answers.add(next == null ? times.first() : next);
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] ops = new String[q];
        int[] t = new int[q];
        for (int i = 0; i < q; i++) {
            ops[i] = in.next();
            t[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int answer : nextTrains(ops, t)) out.append(answer).append('\n');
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
