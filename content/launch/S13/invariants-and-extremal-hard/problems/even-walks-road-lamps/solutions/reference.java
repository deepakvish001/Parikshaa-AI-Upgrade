import java.io.*;
import java.util.*;

public class Main {
    static int top(int[] link, int v) {
        while (link[v] != v) {
            link[v] = link[link[v]];
            v = link[v];
        }
        return v;
    }

    static void settle(int[] order, int[] above, int[] road, int[] oddClub, char[] lamps) {
        int[] left = oddClub.clone();
        for (int j = order.length - 1; j >= 0; j--) {
            int v = order[j];
            if (road[v] < 0) continue;
            lamps[road[v]] = (char) ('0' + left[v]);
            left[above[v]] ^= left[v];
        }
    }

    // Road i joins us[i] and vs[i], clubs are 1..n. Return the smallest lamp string.
    static String smallestLamps(int n, int[] us, int[] vs, String s) {
        int m = us.length;
        int[] link = new int[n + 1];
        for (int v = 0; v <= n; v++) link[v] = v;
        int[] first = new int[n + 1], after = new int[2 * m];
        Arrays.fill(first, -1);
        boolean[] inForest = new boolean[m];
        for (int i = m - 1; i >= 0; i--) {
            int a = top(link, us[i]), b = top(link, vs[i]);
            if (a != b) {  // viz: road
                link[a] = b;
                inForest[i] = true;
                after[2 * i] = first[us[i]];
                first[us[i]] = 2 * i;
                after[2 * i + 1] = first[vs[i]];
                first[vs[i]] = 2 * i + 1;
            }
        }
        int[] part = new int[n + 1], side = new int[n + 1], above = new int[n + 1], road = new int[n + 1];
        int[] order = new int[n];
        Arrays.fill(road, -1);
        int size = 0;
        for (int root = 1; root <= n; root++) {
            if (part[root] != 0) continue;
            part[root] = root;
            int head = size;
            order[size++] = root;
            for (; head < size; head++) {
                int v = order[head];
                for (int e = first[v]; e >= 0; e = after[e]) {
                    int i = e / 2, w = e % 2 == 0 ? vs[i] : us[i];
                    if (part[w] != 0) continue;
                    part[w] = root;
                    side[w] = 1 - side[v];
                    above[w] = v;
                    road[w] = i;
                    order[size++] = w;
                }
            }
        }
        int[] extra = new int[n + 1], oddClub = new int[n + 1], oddPart = new int[n + 1];
        for (int i = 0; i < m; i++) {
            if (!inForest[i] && side[us[i]] == side[vs[i]]) extra[part[us[i]]] = i;
            if (s.charAt(i) == '1') {
                oddClub[us[i]] ^= 1;
                oddClub[vs[i]] ^= 1;
                oddPart[part[us[i]]] ^= 1;
            }
        }
        char[] lamps = new char[m];
        Arrays.fill(lamps, '0');
        settle(order, above, road, oddClub, lamps);
        for (int i = 0; i < m; i++) if (lamps[i] == '1') oddPart[part[us[i]]] ^= 1;
        for (int root = 1; root <= n; root++) {
            if (oddPart[root] == 0) continue;
            int i = extra[root];
            lamps[i] = '1';
            oddClub[us[i]] ^= 1;
            oddClub[vs[i]] ^= 1;
        }
        settle(order, above, road, oddClub, lamps);
        return new String(lamps);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] us = new int[m], vs = new int[m];
        for (int i = 0; i < m; i++) {
            us[i] = in.nextInt();
            vs[i] = in.nextInt();
        }
        System.out.println(smallestLamps(n, us, vs, in.next()));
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
