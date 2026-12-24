import java.io.*;
import java.util.*;

public class Main {
    static class CallLog {
        private int k, start = 0, held = 0;
        private int[] items;

        CallLog(int room) {
            k = room;
            items = new int[room];
        }

        void add(int number) {
            int place = (start + held) % k;
            items[place] = number;  // viz: save
            if (held < k) held++;
            else start = (start + 1) % k;
        }

        int at(int i) {
            if (i > held) return -1;  // viz: none
            int place = (start + held - i) % k;
            return items[place];  // viz: read
        }

        int drop() {
            if (held == 0) return -1;
            int place = start;
            int number = items[place];
            start = (start + 1) % k;
            held--;
            return number;  // viz: out
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        CallLog log = new CallLog(in.nextInt());
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) log.add(in.nextInt());
            else if (op.equals("at")) out.append(log.at(in.nextInt())).append('\n');
            else out.append(log.drop()).append('\n');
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
