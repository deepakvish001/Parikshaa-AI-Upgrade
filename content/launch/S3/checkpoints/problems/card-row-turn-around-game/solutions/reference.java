import java.io.*;
import java.util.*;

public class Main {
    static List<Integer> playRow(int q, char[] kind, int[] value) {
        ArrayDeque<Integer> row = new ArrayDeque<>();
        boolean turned = false;
        List<Integer> said = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            if (kind[i] == 'A') {
                if (turned) {
                    row.addFirst(value[i]);  // viz: add
                } else {
                    row.addLast(value[i]);  // viz: add2
                }
            } else if (kind[i] == 'F') {
                turned = !turned;  // viz: flip
            } else if (row.isEmpty()) {
                said.add(-1);
            } else {
                said.add(turned ? row.pollLast() : row.pollFirst());  // viz: take
            }
        }
        return said;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kind = new char[q];
        int[] value = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next().charAt(0);
            if (kind[i] == 'A') value[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int number : playRow(q, kind, value)) out.append(number).append('\n');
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
