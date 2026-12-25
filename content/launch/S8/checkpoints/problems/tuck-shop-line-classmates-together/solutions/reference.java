import java.io.*;
import java.util.*;

public class Main {
    static class TuckLine {
        int[] ahead = new int[100001], behind = new int[100001], group = new int[100001], tail = new int[100001];
        int head = 0, last = 0;

        void join(int s, int c) {
            if (group[s] != 0) return;
            int a = tail[c] != 0 ? tail[c] : last;
            int b = a != 0 ? behind[a] : head;
            ahead[s] = a; behind[s] = b; group[s] = c;
            if (a != 0) behind[a] = s; else head = s;
            if (b != 0) ahead[b] = s; else last = s;
            tail[c] = s;
        }

        void leave(int s) {
            int c = group[s];
            if (c == 0) return;
            int a = ahead[s], b = behind[s];
            if (tail[c] == s) tail[c] = a != 0 && group[a] == c ? a : 0;
            if (a != 0) behind[a] = b; else head = b;
            if (b != 0) ahead[b] = a; else last = a;
            group[s] = 0;
        }

        int serve() {
            int s = head;
            if (s == 0) return -1;
            leave(s);
            return s;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        TuckLine line = new TuckLine();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("J")) {
                int s = in.nextInt(), c = in.nextInt();
                line.join(s, c);
            } else if (op.equals("L")) {
                line.leave(in.nextInt());
            } else {
                out.append(line.serve()).append('\n');  // viz: op
            }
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
