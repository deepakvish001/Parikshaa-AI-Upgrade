import java.io.*;
import java.util.*;
import java.util.function.Function;
import java.util.stream.*;

public class Main {
    static List<String> dishBoard(List<String> tokens, int k) {
        Map<String, Long> counts = tokens.stream()
                .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
        List<String> board = counts.entrySet().stream()
                .filter(e -> e.getValue() >= k)
                .sorted((a, b) -> {
                    int byCount = Long.compare(b.getValue(), a.getValue());
                    return byCount != 0 ? byCount : a.getKey().compareTo(b.getKey());
                })
                .map(e -> e.getKey() + " " + e.getValue())
                .collect(Collectors.toList());
        return board.isEmpty() ? List.of("none") : board;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        List<String> tokens = new ArrayList<>();
        for (int i = 0; i < n; i++) tokens.add(in.next());
        System.out.println(String.join("\n", dishBoard(tokens, k)));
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
