import java.io.*;
import java.util.*;

public class Main {
    // Student who[i] now wants dish[i] (0 takes the vote back). Return the leader after each message.
    static int[] voteLeaders(int n, int d, int[] who, int[] dish) {
        int[] vote = new int[n + 1], total = new int[d + 1], stamp = new int[d + 1];
        int[] answer = new int[who.length];
        TreeSet<int[]> board = new TreeSet<>((a, b) -> a[0] != b[0] ? Integer.compare(b[0], a[0]) : Integer.compare(a[1], b[1]));
        int clock = 0;
        for (int i = 0; i < who.length; i++) {
            int old = vote[who[i]];
            if (old != dish[i]) {
                for (int side = 0; side < 2; side++) {
                    int x = side == 0 ? old : dish[i];
                    if (x == 0) continue;
                    if (total[x] > 0) board.remove(new int[] {total[x], stamp[x], x});
                    total[x] += side == 0 ? -1 : 1;
                    stamp[x] = ++clock;
                    if (total[x] > 0) board.add(new int[] {total[x], stamp[x], x});
                }
                vote[who[i]] = dish[i];
            }
            answer[i] = board.isEmpty() ? 0 : board.first()[2];  // viz: ask
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt(), q = in.nextInt();
        int[] who = new int[q], dish = new int[q];
        for (int i = 0; i < q; i++) {
            who[i] = in.nextInt();
            dish[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : voteLeaders(n, d, who, dish)) out.append(x).append('\n');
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
