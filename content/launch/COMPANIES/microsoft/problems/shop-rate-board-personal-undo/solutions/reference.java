import java.io.*;
import java.util.*;

public class Main {
    static class PriceBoard {
        int[] who = new int[120001], on = new int[120001], cost = new int[120001], prev = new int[120001], link = new int[120001];
        int[] top = new int[10001], done = new int[10001], undone = new int[10001];
        int used = 0;

        String set(int clerk, int item, int price) {
            int k = ++used;
            who[k] = clerk;
            on[k] = item;
            cost[k] = price;
            prev[k] = top[item];
            top[item] = k;
            link[k] = done[clerk];
            done[clerk] = k;
            undone[clerk] = 0;
            return "OK";
        }
        String remove(int clerk, int item) {
            if (price(item).equals("NONE")) return "NO_ITEM";
            return set(clerk, item, 0);
        }
        String undo(int clerk) {
            int k = done[clerk];
            if (k == 0) return "NOTHING_TO_UNDO";
            if (top[on[k]] != k) return "BLOCKED";
            top[on[k]] = prev[k];
            done[clerk] = link[k];
            link[k] = undone[clerk];
            undone[clerk] = k;
            return "OK";
        }
        String redo(int clerk) {
            int k = undone[clerk];
            if (k == 0) return "NOTHING_TO_REDO";
            if (top[on[k]] != prev[k]) return "BLOCKED";
            top[on[k]] = k;
            undone[clerk] = link[k];
            link[k] = done[clerk];
            done[clerk] = k;
            return "OK";
        }
        String price(int item) {
            int k = top[item];
            return k == 0 || cost[k] == 0 ? "NONE" : Integer.toString(cost[k]);
        }
        String who(int item) {
            int k = top[item];
            return k == 0 ? "NONE" : Integer.toString(who[k]);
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
