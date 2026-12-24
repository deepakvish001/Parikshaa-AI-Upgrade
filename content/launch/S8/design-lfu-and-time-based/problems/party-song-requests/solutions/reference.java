import java.io.*;
import java.util.*;

public class Main {
    static class SongQueue {
        private final HashMap<Integer, Integer> waiting = new HashMap<>();
        private final HashMap<Integer, ArrayDeque<Integer>> piles = new HashMap<>();
        private int top = 0;

        int request(int song) {
            int c = waiting.merge(song, 1, Integer::sum);
            piles.computeIfAbsent(c, k -> new ArrayDeque<>()).push(song);
            top = Math.max(top, c);  // viz: req
            return c;
        }

        int playNext() {
            if (top == 0) return -1;
            int song = piles.get(top).pop();
            waiting.merge(song, -1, Integer::sum);
            if (piles.get(top).isEmpty()) top--;
            return song;  // viz: play
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        SongQueue queue = new SongQueue();
        int q = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            if (in.next().equals("R")) out.append(queue.request(in.nextInt())).append('\n');
            else out.append(queue.playNext()).append('\n');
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
