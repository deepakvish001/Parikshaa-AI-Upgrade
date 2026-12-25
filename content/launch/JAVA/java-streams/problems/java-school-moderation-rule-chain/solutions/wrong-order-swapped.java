import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    record Rule(long a, long b) {}

    static Rule mergeRules(List<Rule> rules) {
        return rules.stream().reduce(
                new Rule(1, 0),
                (first, next) -> new Rule(
                        next.a() * first.a() % MOD,
                        (first.a() * next.b() + first.b()) % MOD));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int q = in.nextInt();
        List<Rule> rules = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            long a = in.nextLong();
            rules.add(new Rule(a, in.nextLong()));
        }
        Rule all = mergeRules(rules);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long s = in.nextLong();
            if (i > 0) out.append(' ');
            out.append((all.a() * s + all.b()) % MOD);
        }
        System.out.println(out);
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
