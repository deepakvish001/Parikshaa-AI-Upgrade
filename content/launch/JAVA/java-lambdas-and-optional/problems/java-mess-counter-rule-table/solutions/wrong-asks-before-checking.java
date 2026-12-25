import java.io.*;
import java.util.*;
import java.util.function.*;

public class Main {
    static BiFunction<Integer, Integer, Integer> merge(String name) {
        switch (name) {
            case "add":
                return Integer::sum;
            case "most":
                return Math::max;
            case "least":
                return Math::min;
            default:
                return (a, b) -> a > b ? a - b : b - a;
        }
    }

    static int tokenFor(Integer old, Supplier<Integer> next) {
        Integer fresh = next.get();
        return Objects.requireNonNullElse(old, fresh);
    }

    static int printed = 0;

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Map<Integer, Integer> tokens = new HashMap<>();
        Supplier<Integer> machine = () -> ++printed;
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("eat")) {
                int roll = in.nextInt();
                int token = tokenFor(tokens.get(roll), machine);
                tokens.put(roll, token);
                out.append(token);
            } else {
                BiFunction<Integer, Integer, Integer> rule = merge(in.next());
                out.append(rule.apply(in.nextInt(), in.nextInt()));
            }
            out.append('\n');
        }
        out.append("printed ").append(printed).append('\n');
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
