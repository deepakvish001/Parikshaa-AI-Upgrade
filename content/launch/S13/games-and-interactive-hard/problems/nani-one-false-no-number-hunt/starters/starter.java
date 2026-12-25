import java.io.*;
import java.util.*;

public class Main {
    static int limit, secret, style;
    static boolean lied = false;
    static int[] state;  // for each number: 0 fits without a false no, 1 needs one false no, 2 is out
    static List<int[]> asked = new ArrayList<>();

    // Is Nani's number on this list?
    static boolean ask(int[] numbers) {
        if (asked.size() == limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        asked.add(numbers.clone());
        int n = state.length - 1;
        boolean[] read = new boolean[n + 1];
        for (int v : numbers) read[v] = true;
        boolean yes;
        if (secret > 0) {
            yes = read[secret];
            if (yes && style > 0 && asked.size() >= style && !lied) {
                yes = false;
                lied = true;
            }
        } else {
            // she keeps the side that looks harder for you
            int weight = style > 0 ? style : limit - asked.size() + 1, balance = 0;
            for (int v = 1; v <= n; v++) {
                if (state[v] == 0) balance += read[v] ? weight - 1 : -weight;
                if (state[v] == 1) balance += read[v] ? 1 : -1;
            }
            yes = balance > 0;
        }
        for (int v = 1; v <= n; v++) {
            if (yes && !read[v]) state[v] = 2;
            if (!yes && read[v]) state[v] = Math.min(2, state[v] + 1);
        }
        return yes;
    }

    // Return the number. Call ask(numbers) at most q times.
    static int findNumber(int n, int q) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        limit = in.nextInt();
        secret = in.nextInt();
        style = in.nextInt();
        state = new int[n + 1];
        int answer = findNumber(n, limit);
        StringBuilder out = new StringBuilder();
        out.append(answer).append('\n').append(asked.size()).append('\n');
        for (int[] numbers : asked) {
            out.append(numbers.length);
            for (int v : numbers) out.append(' ').append(v);
            out.append('\n');
        }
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
