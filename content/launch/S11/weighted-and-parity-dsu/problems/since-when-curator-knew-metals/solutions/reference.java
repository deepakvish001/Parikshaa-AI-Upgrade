import java.io.*;
import java.util.*;

public class Main {
    // diary holds {kind, a, b, t}; t is 0 for a question. Return {line, 0/1} or {-1, -1} per question.
    static List<int[]> sinceWhen(int n, int[][] diary) {
        int[] parent = new int[n + 1], size = new int[n + 1], flip = new int[n + 1], born = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
            born[i] = Integer.MAX_VALUE;
        }
        List<int[]> out = new ArrayList<>();
        for (int line = 1; line <= diary.length; line++) {
            int kind = diary[line - 1][0], a = diary[line - 1][1], b = diary[line - 1][2], t = diary[line - 1][3];
            if (kind == 1) {
                int pa = 0, pb = 0;
                while (parent[a] != a) { pa ^= flip[a]; a = parent[a]; }
                while (parent[b] != b) { pb ^= flip[b]; b = parent[b]; }
                if (a != b) {
                    if (size[a] < size[b]) { int s = a; a = b; b = s; }
                    parent[b] = a;
                    flip[b] = pa ^ pb ^ t;
                    born[b] = line;  // viz: join
                    size[a] += size[b];
                }
                continue;
            }
            int last = 0, side = 0;
            while (a != b) {
                if (born[a] > born[b]) { int s = a; a = b; b = s; }
                if (parent[a] == a) { last = side = -1; break; }
                last = born[a];
                side ^= flip[a];
                a = parent[a];
            }
            out.add(new int[] {last, side});  // viz: ask
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[][] diary = new int[q][4];
        for (int[] d : diary) {
            d[0] = in.nextInt();
            d[1] = in.nextInt();
            d[2] = in.nextInt();
            if (d[0] == 1) d[3] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (int[] r : sinceWhen(n, diary)) {
            if (r[0] < 0) text.append("unknown\n");
            else text.append(r[0]).append(r[1] == 1 ? " different\n" : " same\n");
        }
        System.out.print(text);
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
