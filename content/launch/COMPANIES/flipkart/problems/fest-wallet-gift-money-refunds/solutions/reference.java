import java.io.*;
import java.util.*;

public class Main {
    static class Wallet {
        private final HashMap<Integer, long[]> money = new HashMap<>();
        private final HashMap<Integer, long[]> paid = new HashMap<>();

        String open(int u) {
            if (money.containsKey(u)) return "ERR USER_EXISTS";
            money.put(u, new long[2]);
            return "OK";
        }

        String add(int u, long a) {
            if (!money.containsKey(u)) return "ERR NO_USER";
            money.get(u)[0] += a;
            return "OK";
        }

        String gift(int u, long a) {
            if (!money.containsKey(u)) return "ERR NO_USER";
            money.get(u)[1] += a;
            return "OK";
        }

        String pay(int p, int u, long a) {
            if (paid.containsKey(p)) return "ERR PAYMENT_EXISTS";
            long[] have = money.get(u);
            if (have == null) return "ERR NO_USER";
            if (have[0] + have[1] < a) return "ERR LOW_BALANCE";
            long g = Math.min(a, have[1]), c = a - g;
            have[0] -= c;
            have[1] -= g;
            paid.put(p, new long[] {u, c, g});
            return "OK " + g + " " + c;
        }

        String refund(int p, long a) {
            long[] row = paid.get(p);
            if (row == null) return "ERR NO_PAYMENT";
            if (a > row[1] + row[2]) return "ERR TOO_MUCH";
            long c = Math.min(a, row[1]), g = a - c;
            row[1] -= c;
            row[2] -= g;
            long[] have = money.get((int) row[0]);
            have[0] += c;
            have[1] += g;
            return "OK " + g + " " + c;
        }

        String send(int u, int v, long a) {
            if (!money.containsKey(u) || !money.containsKey(v)) return "ERR NO_USER";
            if (u == v) return "ERR SAME_USER";
            if (money.get(u)[0] < a) return "ERR LOW_BALANCE";
            money.get(u)[0] -= a;
            money.get(v)[0] += a;
            return "OK";
        }

        String balance(int u) {
            long[] have = money.get(u);
            if (have == null) return "ERR NO_USER";
            return have[0] + " " + have[1];
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Wallet wallet = new Wallet();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next(), reply;
            if (cmd.equals("OPEN")) reply = wallet.open(in.nextInt());
            else if (cmd.equals("ADD")) reply = wallet.add(in.nextInt(), in.nextLong());
            else if (cmd.equals("GIFT")) reply = wallet.gift(in.nextInt(), in.nextLong());
            else if (cmd.equals("PAY")) reply = wallet.pay(in.nextInt(), in.nextInt(), in.nextLong());
            else if (cmd.equals("REFUND")) reply = wallet.refund(in.nextInt(), in.nextLong());
            else if (cmd.equals("SEND")) reply = wallet.send(in.nextInt(), in.nextInt(), in.nextLong());
            else reply = wallet.balance(in.nextInt());
            out.append(reply).append('\n');  // viz: run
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
