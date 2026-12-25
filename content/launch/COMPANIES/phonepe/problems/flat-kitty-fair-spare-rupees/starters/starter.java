import java.io.*;
import java.util.*;

public class Main {
    static class Kitty {

        String add(String name) {
            // TODO: your code here
            return "";
        }

        String bill(String payer, long amount, String[] people) {
            // TODO: your code here
            return "";
        }

        String cancel(int id) {
            // TODO: your code here
            return "";
        }

        String pay(String a, String b, long x) {
            // TODO: your code here
            return "";
        }

        String balanceOf(String name) {
            // TODO: your code here
            return "";
        }

        String top() {
            // TODO: your code here
            return "";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Kitty kitty = new Kitty();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next();
            if (command.equals("ADD")) {
                out.append(kitty.add(in.next()));
            } else if (command.equals("BILL")) {
                String payer = in.next();
                long amount = in.nextLong();
                String[] people = new String[in.nextInt()];
                for (int i = 0; i < people.length; i++) people[i] = in.next();
                out.append(kitty.bill(payer, amount, people));
            } else if (command.equals("CANCEL")) {
                out.append(kitty.cancel(in.nextInt()));
            } else if (command.equals("PAY")) {
                String a = in.next(), b = in.next();
                out.append(kitty.pay(a, b, in.nextLong()));
            } else if (command.equals("BALANCE")) {
                out.append(kitty.balanceOf(in.next()));
            } else {
                out.append(kitty.top());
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
