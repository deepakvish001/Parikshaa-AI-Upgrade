import java.io.*;
import java.util.*;
import java.util.function.*;

public class Main {
    static Function<Integer, Integer> step(String kind, int x) {
        switch (kind) {
            case "add":
                return v -> v + x;
            case "off":
                return v -> Math.max(0, v - x);
            case "half":
                return v -> v / 2;
            default:
                return v -> Math.min(v, x);
        }
    }

    static Function<Integer, Integer> inOrder(List<Function<Integer, Integer>> steps) {
        if (steps.isEmpty()) return v -> 0;
        Function<Integer, Integer> all = Function.identity();
        for (Function<Integer, Integer> s : steps) all = all.andThen(s);
        return all;
    }

    static Function<Integer, Integer> lastFirst(List<Function<Integer, Integer>> steps) {
        Function<Integer, Integer> all = Function.identity();
        for (Function<Integer, Integer> s : steps) all = all.compose(s);
        return all;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        List<Function<Integer, Integer>> steps = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            if (cmd.equals("push")) {
                String kind = in.next();
                steps.add(step(kind, in.nextInt()));
            } else if (cmd.equals("pop")) {
                if (!steps.isEmpty()) steps.remove(steps.size() - 1);
            } else {
                int v = in.nextInt();
                out.append(inOrder(steps).apply(v)).append(' ');
                out.append(lastFirst(steps).apply(v)).append('\n');
            }
        }
        out.append("steps ").append(steps.size()).append('\n');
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
