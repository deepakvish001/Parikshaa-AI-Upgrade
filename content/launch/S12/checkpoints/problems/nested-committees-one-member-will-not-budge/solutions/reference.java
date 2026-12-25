import java.io.*;
import java.util.*;

public class Main {
    // Return {result, fewest changes, then one answer for every member in order}.
    static List<Integer> lockedChanges(String motion) {
        int len = motion.length();
        int[] value = new int[len], needK = new int[len], up = new int[len], start = new int[len + 1];
        int[] stack = new int[len];
        int total = 0, top = 0, number = 0;
        for (int i = 0; i < len; i++) {
            char ch = motion.charAt(i);
            if (Character.isDigit(ch)) {
                number = number * 10 + (ch - '0');
                if (i + 1 < len && (Character.isDigit(motion.charAt(i + 1)) || motion.charAt(i + 1) == '(')) continue;
                up[total] = top > 0 ? stack[top - 1] : -1;
                value[total++] = number;
                number = 0;
            } else if (ch == '(') {
                up[total] = top > 0 ? stack[top - 1] : -1;
                stack[top++] = total;
                needK[total++] = number;
                number = 0;
            } else if (ch == ')') {
                top--;
            }
        }
        for (int c = 1; c < total; c++) start[up[c] + 1]++;
        for (int v = 0; v < total; v++) start[v + 1] += start[v];
        int[] kids = new int[total], fill = Arrays.copyOf(start, total);
        for (int c = 1; c < total; c++) kids[fill[up[c]]++] = c;
        int huge = 1000000000;
        int[] cost = new int[total], take = new int[total], spare = new int[total];
        Arrays.fill(cost, 1);
        Arrays.fill(spare, huge);
        for (int v = total - 1; v >= 0; v--) {
            int a = start[v], b = start[v + 1];
            if (a == b) continue;
            int yes = 0;
            for (int i = a; i < b; i++) yes += value[kids[i]];
            value[v] = yes >= needK[v] ? 1 : 0;
            take[v] = value[v] == 1 ? yes - needK[v] + 1 : needK[v] - yes;
            long[] same = new long[b - a];
            int[] other = new int[b - a];
            int s = 0, o = 0;
            for (int i = a; i < b; i++) {
                int c = kids[i];
                if (value[c] == value[v]) same[s++] = (long) cost[c] * 1000000 + c;
                else other[o++] = c;
            }
            Arrays.sort(same, 0, s);
            for (int r = 0; r < s; r++) kids[a + r] = (int) (same[r] % 1000000);
            for (int r = 0; r < o; r++) kids[a + s + r] = other[r];
            int sum = 0;
            for (int r = 0; r < take[v]; r++) sum += cost[kids[a + r]];
            cost[v] = sum;
            if (s > take[v]) spare[v] = cost[kids[a + take[v]]];
        }
        int[] limit = new int[total], plus = new int[total];
        limit[0] = huge;
        List<Integer> out = new ArrayList<>();
        out.add(value[0]);
        out.add(cost[0]);
        for (int v = 0; v < total; v++) {
            if (start[v] == start[v + 1]) {
                int best = limit[v] + plus[v];
                out.add(best < huge / 2 ? best : -1);
                continue;
            }
            for (int i = start[v]; i < start[v + 1]; i++) {
                int c = kids[i];
                if (i - start[v] < take[v]) {
                    int more = cost[v] - cost[c];
                    limit[c] = Math.min(spare[v], limit[v] - more); plus[c] = plus[v] + more;  // viz: chosen
                } else {
                    limit[c] = 0; plus[c] = cost[0];  // viz: free
                }
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String motion = in.next();
        List<Integer> out = lockedChanges(motion);
        System.out.println(out.get(0) + " " + out.get(1));
        StringBuilder line = new StringBuilder();
        for (int i = 2; i < out.size(); i++) line.append(i > 2 ? " " : "").append(out.get(i));
        System.out.println(line);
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
