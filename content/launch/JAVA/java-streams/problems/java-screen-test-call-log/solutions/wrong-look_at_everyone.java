import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static List<Integer> audition(List<Integer> scores, int kind, int low, int k, List<String> log) {
        Stream<Integer> flow = scores.stream().peek(s -> log.add("see " + s));
        if (kind == 2) flow = flow.sorted();
        return flow.filter(s -> s >= low)
                .peek(s -> log.add("call " + s))
                .collect(Collectors.toList())
                .stream().limit(k).collect(Collectors.toList());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        List<Integer> scores = new ArrayList<>();
        for (int i = 0; i < n; i++) scores.add(in.nextInt());
        List<Integer> queue = Collections.unmodifiableList(scores);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int kind = in.nextInt(), low = in.nextInt(), k = in.nextInt();
            List<String> log = new ArrayList<>();
            List<Integer> picked = audition(queue, kind, low, k, log);
            out.append(String.join(", ", log)).append('\n').append("picked:");
            for (int s : picked) out.append(' ').append(s);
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
