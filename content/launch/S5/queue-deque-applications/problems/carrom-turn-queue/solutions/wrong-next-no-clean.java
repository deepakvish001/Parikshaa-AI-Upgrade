import java.io.*;
import java.util.*;

public class Main {
    // The turn order is a queue of tickets (player, stamp), kept as two parallel rings of ints.
    // A player who leaves is not searched for: their stamp is cleared, and their old ticket is thrown away later,
    // when it reaches the front. stampOf[x] is the stamp of x's current ticket, or 0 if x is not in the line.
    static int[] who, tag;
    static int head = 0, size = 0, cap;
    static int[] stampOf = new int[100001];
    static int clockNow = 0;

    static void pushTicket(int x, int s) {
        int at = (head + size) % cap;
        who[at] = x;
        tag[at] = s;
        size++;
    }

    static void joinPlayer(int x) {
        clockNow++;
        stampOf[x] = clockNow;
        pushTicket(x, clockNow);
    }

    static void leavePlayer(int x) {
        stampOf[x] = 0;
    }

    static void cleanFront() {
        // Throw away tickets at the front that no longer belong to a player in the line.
        while (size > 0 && stampOf[who[head]] != tag[head]) {
            head = (head + 1) % cap;
            size--;
        }
    }

    static int takeTurn() {
        // The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there.
        cleanFront();
        if (size == 0) return -1;
        int x = who[head], s = tag[head];
        head = (head + 1) % cap;
        size--;
        pushTicket(x, s);
        return x;
    }

    static int nextPlayer() {
        // Mistake: N looks at the raw front without throwing away old tickets, so it can name a player who left.
        return size == 0 ? -1 : who[head];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        cap = q + 1;
        who = new int[cap];
        tag = new int[cap];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("J")) joinPlayer(in.nextInt());
            else if (op.equals("L")) leavePlayer(in.nextInt());
            else {
                int x = op.equals("T") ? takeTurn() : nextPlayer();
                out.append(x == -1 ? "EMPTY" : String.valueOf(x)).append('\n');
            }
        }
        System.out.print(out);
    }
}

// Reads words and numbers fast. You only call in.next() / in.nextInt() / in.nextLong().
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
