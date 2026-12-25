import java.io.*;
import java.util.*;
import java.util.function.*;

public class Main {
    static Predicate<Integer> between(int lo, int hi) {
        // TODO: return a lambda that says whether an age is from lo to hi
        return null;
    }

    static int countPassing(List<Integer> ages, Predicate<Integer> rule) {
        // TODO: count the entries that pass the rule
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Predicate<Integer> a = between(in.nextInt(), in.nextInt());
        Predicate<Integer> b = between(in.nextInt(), in.nextInt());
        int n = in.nextInt();
        int q = in.nextInt();
        List<Integer> ages = new ArrayList<>();
        for (int i = 0; i < n; i++) ages.add(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("board")) {
                ages.add(in.nextInt());
                out.append(ages.size());
            } else if (cmd.equals("in")) {
                out.append(countPassing(ages, a));
            } else if (cmd.equals("out")) {
                out.append(countPassing(ages, a.negate()));
            } else if (cmd.equals("both")) {
                out.append(countPassing(ages, a.and(b)));
            } else {
                out.append(countPassing(ages, a.or(b)));
            }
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
