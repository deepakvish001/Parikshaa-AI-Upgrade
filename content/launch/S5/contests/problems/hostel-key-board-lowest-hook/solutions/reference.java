import java.io.*;
import java.util.*;

public class Main {
    // Return the hook of every return in order, followed by the number of keys on a wrong hook.
    static List<Integer> keyBoard(int n, int q, int[] kind, int[] room) {
        int[] where = new int[n + 1];
        for (int x = 1; x <= n; x++) where[x] = x;
        PriorityQueue<Integer> empty = new PriorityQueue<>();
        List<Integer> answer = new ArrayList<>();
        for (int i = 0; i < q; i++) {
            int x = room[i];
            if (kind[i] == 1) {
                empty.add(where[x]);
                where[x] = 0;  // viz: take
            } else {
                where[x] = empty.poll();
                answer.add(where[x]);  // viz: hang
            }
        }
        int wrong = 0;
        for (int x = 1; x <= n; x++)
            if (where[x] != 0 && where[x] != x) wrong++;
        answer.add(wrong);
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] kind = new int[q];
        int[] room = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.nextInt();
            room[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : keyBoard(n, q, kind, room)) out.append(v).append('\n');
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
