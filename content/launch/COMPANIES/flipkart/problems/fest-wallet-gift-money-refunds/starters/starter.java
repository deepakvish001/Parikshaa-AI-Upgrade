import java.io.*;
import java.util.*;

public class Main {
    static class Wallet {
        // TODO: your state here

        String open(int u) {
            return "";
        }

        String add(int u, long a) {
            return "";
        }

        String gift(int u, long a) {
            return "";
        }

        String pay(int p, int u, long a) {
            return "";
        }

        String refund(int p, long a) {
            return "";
        }

        String send(int u, int v, long a) {
            return "";
        }

        String balance(int u) {
            return "";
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
