import java.io.*;
import java.util.*;
import java.util.function.Supplier;

public class Main {
    static void addCues(List<Supplier<String>> cues, int from, int to, int[] takes) {
        final int[] snapshot = takes.clone();
        for (int s = from; s <= to; s++) {
            final int scene = s;
            final int frozen = takes[s];
            final int[] reads = {0};
            cues.add(() -> {
                reads[0]++;
                return scene + " " + frozen + " " + snapshot[scene] + " " + reads[0];
            });
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] takes = new int[n + 1];
        for (int i = 1; i <= n; i++) takes[i] = in.nextInt();
        List<Supplier<String>> cues = new ArrayList<>();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int kind = in.nextInt();
            int x = in.nextInt();
            if (kind == 1) addCues(cues, x, x, takes);
            else if (kind == 4) addCues(cues, x, in.nextInt(), takes);
            else if (kind == 2) takes[x]++;
            else out.append(cues.get(x - 1).get()).append('\n');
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
