import java.io.*;
import java.util.*;

public class Main {
    static final int JOKER = 0;
    static int p;

    static int nextSeat(int turn, int steps) {
        return (turn + steps) % p;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        p = readInt(in);
        int[] cards = new int[n];
        int[] owner = new int[n];      // owner[i] = player index that got card i
        int[] count = new int[p];
        int turn = 0;
        for (int i = 0; i < n; i++) {
            int c = readInt(in);
            cards[i] = c;
            owner[i] = turn;
            count[turn]++;                                                     // viz: give
            if (c == JOKER) {
                turn = nextSeat(turn, 2);                                      // viz: skip
            } else {
                turn = nextSeat(turn, 1);
            }
        }
        // Group the cards by owner, keeping their order: start[k] is where player k's cards begin.
        int[] start = new int[p + 1];
        for (int k = 0; k < p; k++) start[k + 1] = start[k] + count[k];
        int[] fill = Arrays.copyOf(start, p);
        int[] grouped = new int[n];
        for (int i = 0; i < n; i++) grouped[fill[owner[i]]++] = cards[i];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < p; k++) {
            out.append(count[k]);
            for (int j = start[k]; j < start[k + 1]; j++) out.append(' ').append(grouped[j]);
            out.append('\n');
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = in.read();
        }
        return v;
    }
}
