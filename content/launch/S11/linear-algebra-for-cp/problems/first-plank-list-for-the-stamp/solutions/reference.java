import java.io.*;
import java.util.*;

public class Main {
    static int[] basis = new int[30], stamp = new int[30];

    static boolean reachable(int x, int after) {
        while (x != 0) {
            int b = 31 - Integer.numberOfLeadingZeros(x);
            if (stamp[b] <= after) return false;
            x ^= basis[b];
        }
        return true;
    }

    static int[] firstPlankList(int[] marks, int target) {
        int n = marks.length;
        for (int i = 1; i <= n; i++) {
            int v = marks[i - 1], at = i;
            while (v != 0) {
                int b = 31 - Integer.numberOfLeadingZeros(v);
                if (stamp[b] < at) {
                    int t = basis[b];
                    basis[b] = v;
                    v = t;
                    t = stamp[b];
                    stamp[b] = at;
                    at = t;
                    if (at == 0) break;
                }
                v ^= basis[b];  // viz: insert
            }
        }
        if (!reachable(target, 0)) return new int[] {-1};
        int[] chosen = new int[n];
        int k = 0, rest = target;
        for (int i = 1; i <= n && rest != 0; i++) {
            if (reachable(rest ^ marks[i - 1], i)) {
                chosen[k++] = i;
                rest ^= marks[i - 1];
            }
            int now = rest;  // viz: decide
        }
        return Arrays.copyOf(chosen, k);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), target = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        int[] answer = firstPlankList(marks, target);
        if (answer.length == 1 && answer[0] == -1) {
            System.out.println(-1);
        } else {
            StringBuilder sb = new StringBuilder().append(answer.length);
            for (int x : answer) sb.append(' ').append(x);
            System.out.println(sb);
        }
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
