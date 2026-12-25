import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static class LateBoard {
        private final List<Integer> delays = new ArrayList<>();
        private int grace = 0;

        void add(int d) {
            delays.add(d);
        }

        void setGrace(int g) {
            grace = g;
        }

        private final Map<Integer, Stream<Integer>> made = new HashMap<>();

        Stream<Integer> report(int low) {
            return made.computeIfAbsent(low, k -> delays.stream().filter(d -> d >= low + grace));
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        LateBoard board = new LateBoard();
        List<Stream<Integer>> reports = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int value = in.nextInt();
            if (op.equals("add")) board.add(value);
            else if (op.equals("grace")) board.setGrace(value);
            else if (op.equals("make")) reports.add(board.report(value));
            else {
                try {
                    List<Integer> listed = reports.get(value - 1).collect(Collectors.toList());
                    long sum = listed.stream().mapToLong(Integer::longValue).sum();
                    int first = listed.isEmpty() ? -1 : listed.get(0);
                    out.append(listed.size()).append(' ').append(sum).append(' ').append(first).append('\n');
                } catch (IllegalStateException e) {
                    out.append("used\n");
                }
            }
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
