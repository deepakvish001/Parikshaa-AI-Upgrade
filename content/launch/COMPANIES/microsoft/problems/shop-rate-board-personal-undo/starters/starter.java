import java.io.*;
import java.util.*;

public class Main {
    static class PriceBoard {
        // TODO: your data goes here

        String set(int clerk, int item, int price) {
            // TODO: your code here
            return "OK";
        }
        String remove(int clerk, int item) {
            // TODO: your code here
            return "OK";
        }
        String undo(int clerk) {
            // TODO: your code here
            return "OK";
        }
        String redo(int clerk) {
            // TODO: your code here
            return "OK";
        }
        String price(int item) {
            // TODO: your code here
            return "NONE";
        }
        String who(int item) {
            // TODO: your code here
            return "NONE";
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        PriceBoard board = new PriceBoard();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String word = in.next(), reply;
            int first = in.nextInt();
            if (word.equals("SET")) {
                int item = in.nextInt();
                reply = board.set(first, item, in.nextInt());
            } else if (word.equals("REMOVE")) reply = board.remove(first, in.nextInt());
            else if (word.equals("UNDO")) reply = board.undo(first);
            else if (word.equals("REDO")) reply = board.redo(first);
            else if (word.equals("PRICE")) reply = board.price(first);
            else reply = board.who(first);
            out.append(reply).append('\n');  // viz: reply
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
