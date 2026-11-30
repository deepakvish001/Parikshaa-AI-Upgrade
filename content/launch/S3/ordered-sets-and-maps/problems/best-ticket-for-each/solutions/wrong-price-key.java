import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), m = nextInt(in);
        int[] p = new int[n], c = new int[n], b = new int[m], s = new int[m];
        for (int i = 0; i < n; i++) {
            p[i] = nextInt(in);
            c[i] = nextInt(in);
        }
        for (int j = 0; j < m; j++) {
            b[j] = nextInt(in);
            s[j] = nextInt(in);
        }
        Integer[] bySeats = new Integer[n], order = new Integer[m];
        for (int i = 0; i < n; i++) bySeats[i] = i;
        for (int j = 0; j < m; j++) order[j] = j;
        Arrays.sort(bySeats, (x, y) -> Integer.compare(c[y], c[x]));
        Arrays.sort(order, (x, y) -> s[x] != s[y] ? Integer.compare(s[y], s[x]) : Integer.compare(x, y));
        // WRONG: price -> 1 room number. put() on a price that is already a key replaces its
        // room, so of 2 open rooms with the same price only the last one opened is kept.
        TreeMap<Integer, Integer> open = new TreeMap<>();
        int[] ans = new int[m];
        int nxt = 0;
        for (int j : order) {
            while (nxt < n && c[bySeats[nxt]] >= s[j]) {
                int room = bySeats[nxt] + 1;
                open.put(p[room - 1], room);
                nxt++;
            }
            Integer price = open.floorKey(b[j]);
            if (price == null) {
                ans[j] = -1;
                continue;
            }
            int room = open.remove(price);
            ans[j] = room;
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < m; j++) out.append(ans[j]).append('\n');
        System.out.print(out);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int x = in.read();
        while (x < '0' || x > '9') x = in.read();
        int v = 0;
        while (x >= '0' && x <= '9') {
            v = v * 10 + (x - '0');
            x = in.read();
        }
        return v;
    }
}
