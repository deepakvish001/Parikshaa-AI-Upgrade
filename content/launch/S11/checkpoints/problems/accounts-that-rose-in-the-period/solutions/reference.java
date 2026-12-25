import java.io.*;
import java.util.*;

public class Main {
    // account[i], balance[i] for i = 1..n; ql[k], qr[k] are the periods. Return one count for each.
    static int[] risenAccounts(int n, int[] account, int[] balance, int[] ql, int[] qr) {
        int q = ql.length;
        int[] prv = new int[n + 1], last = new int[n + 1], tree = new int[n + 2], answer = new int[q];
        int[] top = new int[n + 1], under = new int[n + 1];
        int[] openHead = new int[n + 1], openNext = new int[n + 1];
        int[] askHead = new int[n + 1], askNext = new int[q + 1];
        for (int i = 1; i <= n; i++) {
            int a = account[i];
            prv[i] = last[a];
            last[a] = i;
            while (top[a] != 0 && balance[top[a]] < balance[i]) {
                int j = top[a];
                top[a] = under[j];
                openNext[j] = openHead[i];
                openHead[i] = j;
            }
            under[i] = top[a];
            top[a] = i;
        }
        for (int k = 0; k < q; k++) {
            askNext[k + 1] = askHead[qr[k]];
            askHead[qr[k]] = k + 1;
        }
        for (int r = 1; r <= n; r++) {
            for (int i = openHead[r]; i != 0; i = openNext[i]) {
                for (int p = prv[i] + 1; p <= n; p += p & -p) tree[p] += 1;  // viz: open
                for (int p = i + 1; p <= n; p += p & -p) tree[p] -= 1;
            }
            for (int e = askHead[r]; e != 0; e = askNext[e]) {
                int total = 0;
                for (int p = ql[e - 1]; p > 0; p &= p - 1) total += tree[p];
                answer[e - 1] = total;  // viz: ask
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] account = new int[n + 1], balance = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            account[i] = in.nextInt();
            balance[i] = in.nextInt();
        }
        int[] ql = new int[q], qr = new int[q];
        for (int k = 0; k < q; k++) {
            ql[k] = in.nextInt();
            qr[k] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int v : risenAccounts(n, account, balance, ql, qr)) out.append(v).append('\n');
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
