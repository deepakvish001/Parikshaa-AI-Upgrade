import java.io.*;
import java.util.*;

public class Main {
    // tag[i] is the tag of locker i. Return the fewest moves from 0 to n - 1.
    static int fewestHops(int n, int[] tag) {
        HashMap<Integer, List<Integer>> groups = new HashMap<>();
        for (int i = 0; i < n; i++) groups.computeIfAbsent(tag[i], key -> new ArrayList<>()).add(i);
        int[] moves = new int[n];
        Arrays.fill(moves, -1);
        moves[0] = 0;
        int[] order = new int[n];
        int size = 1;
        for (int head = 0; head < size; head++) {
            int i = order[head];
            List<Integer> near = groups.remove(tag[i]);
            if (near == null) near = new ArrayList<>();
            near.add(i - 1);
            near.add(i + 1);
            for (int j : near) {
                if (j >= 0 && j < n && moves[j] == -1) {
                    moves[j] = moves[i] + 1;  // viz: reach
                    order[size++] = j;
                }
            }
        }
        return moves[n - 1];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] tag = new int[n];
        for (int i = 0; i < n; i++) tag[i] = in.nextInt();
        System.out.println(fewestHops(n, tag));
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
