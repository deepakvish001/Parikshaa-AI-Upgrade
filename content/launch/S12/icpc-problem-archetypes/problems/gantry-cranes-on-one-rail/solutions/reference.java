import java.io.*;
import java.util.*;

public class Main {
    static List<Long> railCranes(long g, long length, long[] positions, long[][] commands) {
        int n = positions.length;
        long top = length - (n - 1) * g;
        TreeMap<Integer, Long> runs = new TreeMap<>();
        for (int i = 0; i < n; i++) runs.put(i, positions[i] - i * g);
        long[] tree = new long[n + 1];
        List<Long> answers = new ArrayList<>();
        for (long[] c : commands) {
            int i = (int) c[1] - 1;
            if (c[0] == 2) {
                long total = 0;
                for (int at = i + 1; at > 0; at &= at - 1) total += tree[at];
                answers.add(total);  // viz: report
                continue;
            }
            long y = Math.min(Math.max(c[2] - i * g, 0), top);
            long old = runs.floorEntry(i).getValue();
            if (y > old) {
                int a = i;
                long have = old;
                while (true) {
                    Map.Entry<Integer, Long> next = runs.higherEntry(a);
                    int z = next == null ? n : next.getKey();
                    addRange(tree, a, z, y - have);  // viz: push
                    if (z == n || next.getValue() >= y) break;
                    if (a != i) runs.remove(a);
                    a = z;
                    have = next.getValue();
                }
                if (a != i) runs.remove(a);
                runs.put(i, y);
            } else if (y < old) {
                int z = i + 1;
                if (z < n) runs.putIfAbsent(z, old);
                Map.Entry<Integer, Long> run = runs.floorEntry(i);
                while (run != null && run.getValue() > y) {
                    addRange(tree, run.getKey(), z, run.getValue() - y);  // viz: pull
                    z = run.getKey();
                    runs.remove(z);
                    run = runs.lowerEntry(z);
                }
                runs.put(z, y);
            }
        }
        return answers;
    }

    static void addRange(long[] tree, int a, int z, long amount) {
        for (int at = a + 1; at < tree.length; at += at & -at) tree[at] += amount;
        for (int at = z + 1; at < tree.length; at += at & -at) tree[at] -= amount;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        long g = in.nextLong(), length = in.nextLong();
        long[] positions = new long[n];
        for (int i = 0; i < n; i++) positions[i] = in.nextLong();
        long[][] commands = new long[q][3];
        for (int k = 0; k < q; k++) {
            commands[k][0] = in.nextLong();
            commands[k][1] = in.nextLong();
            if (commands[k][0] == 1) commands[k][2] = in.nextLong();
        }
        StringBuilder out = new StringBuilder();
        for (long value : railCranes(g, length, positions, commands)) out.append(value).append('\n');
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
