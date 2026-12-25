import java.io.*;
import java.util.*;

public class Main {
    static class Ledger {

        Ledger(int n) {
        }

        String cash(int a, long x) {
            // TODO: your code here
            return "";
        }

        String send(int a, int b, long x) {
            // TODO: your code here
            return "";
        }

        String reverseTransfer(int id) {
            // TODO: your code here
            return "";
        }

        String mark(String name) {
            // TODO: your code here
            return "";
        }

        String back(String name) {
            // TODO: your code here
            return "";
        }

        String drop(String name) {
            // TODO: your code here
            return "";
        }

        String balance(int a) {
            // TODO: your code here
            return "";
        }

        String rich() {
            // TODO: your code here
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Ledger ledger = new Ledger(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("CASH")) {
                int a = in.nextInt();
                out.append(ledger.cash(a, in.nextLong()));
            } else if (command.equals("SEND")) {
                int a = in.nextInt(), b = in.nextInt();
                out.append(ledger.send(a, b, in.nextLong()));
            } else if (command.equals("REVERSE")) {
                out.append(ledger.reverseTransfer(in.nextInt()));
            } else if (command.equals("MARK")) {
                out.append(ledger.mark(in.next()));
            } else if (command.equals("BACK")) {
                out.append(ledger.back(in.next()));
            } else if (command.equals("DROP")) {
                out.append(ledger.drop(in.next()));
            } else if (command.equals("BALANCE")) {
                out.append(ledger.balance(in.nextInt()));
            } else {
                out.append(ledger.rich());
            }
            out.append('\n');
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
