import java.io.*;
import java.util.*;

public class Main {
    static int[] tileSize, frameSize;
    static long asked = 0, allowed = 0;

    static int ask(int i, int j) {
        if (++asked > allowed) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return Integer.compare(tileSize[i], frameSize[j]);
    }

    // Return {tile, frame} of the k-th smallest size.
    static int[] kthPair(int n, int k) {
        SplittableRandom rng = new SplittableRandom();
        int[] tiles = new int[n], frames = new int[n];
        for (int i = 0; i < n; i++) tiles[i] = frames[i] = i + 1;
        int have = n;
        while (true) {
            int frame = frames[rng.nextInt(have)];
            int[] smaller = new int[have], bigger = new int[have], low = new int[have], high = new int[have];
            int s = 0, b = 0, l = 0, h = 0, partner = 0;
            for (int x = 0; x < have; x++) {
                int tile = tiles[x];
                int way = ask(tile, frame);
                if (way < 0) smaller[s++] = tile;
                else if (way > 0) bigger[b++] = tile;
                else partner = tile;  // viz: try
            }
            for (int x = 0; x < have; x++) {
                int other = frames[x];
                if (other == frame) continue;
                if (ask(partner, other) > 0) low[l++] = other;
                else high[h++] = other;
            }
            int rank = s + 1;
            if (k == rank) return new int[] {partner, frame};
            if (k < rank) {
                tiles = smaller;
                frames = low;
                have = s;
            } else {
                tiles = bigger;
                frames = high;
                have = b;
                k -= rank;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        tileSize = new int[n + 1];
        frameSize = new int[n + 1];
        for (int i = 1; i <= n; i++) tileSize[i] = in.nextInt();
        for (int i = 1; i <= n; i++) frameSize[i] = in.nextInt();
        allowed = 30L * n + 100;
        int[] answer = kthPair(n, k);
        System.out.println(answer[0] + " " + answer[1]);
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
