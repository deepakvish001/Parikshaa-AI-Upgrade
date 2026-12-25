import java.io.*;
import java.util.*;

public class Main {
    static PriorityQueue<int[]> common = new PriorityQueue<>((u, v) -> u[0] != v[0] ? Integer.compare(u[0], v[0]) : Integer.compare(u[1], v[1]));
    static HashMap<Integer, PriorityQueue<int[]>> own = new HashMap<>();
    static int[] seller = new int[100001], price = new int[100001];
    static boolean[] sold = new boolean[100001], paused = new boolean[100001];

    static void offer(int s) {
        PriorityQueue<int[]> h = own.get(s);
        if (h == null) return;
        while (!h.isEmpty() && (sold[h.peek()[1]] || price[h.peek()[1]] != h.peek()[0])) h.poll();
        if (!h.isEmpty() && !paused[s]) common.add(new int[] {h.peek()[0], h.peek()[1], s});
    }

    // Return the answer lines of the BUY commands, in order.
    static List<String> runStore(int q, String[] kind, int[] a, int[] b) {
        List<String> out = new ArrayList<>();
        int added = 0;
        for (int i = 0; i < q; i++) {
            String word = kind[i];  // viz: cmd
            if (word.equals("ADD")) {
                int x = ++added;
                seller[x] = a[i];
                price[x] = b[i];
                own.computeIfAbsent(a[i], k -> new PriorityQueue<>((u, v) -> u[0] != v[0] ? Integer.compare(u[0], v[0]) : Integer.compare(u[1], v[1]))).add(new int[] {b[i], x});
                offer(a[i]);
            } else if (word.equals("PRICE")) {
                int x = a[i];
                if (!sold[x]) {
                    price[x] = b[i];
                    own.get(seller[x]).add(new int[] {b[i], x});
                    offer(seller[x]);
                }
            } else if (word.equals("PAUSE")) {
                paused[a[i]] = true;
            } else if (word.equals("RESUME")) {
                paused[a[i]] = false;
                offer(a[i]);
            } else {
                String found = "-1";
                while (!common.isEmpty()) {
                    int[] top = common.poll();
                    int p = top[0], x = top[1], s = top[2];
                    PriorityQueue<int[]> h = own.get(s);
                    if (!sold[x] && price[x] == p && !paused[s] && !h.isEmpty() && h.peek()[1] == x && h.peek()[0] == p) {
                        sold[x] = true;
                        found = x + " " + p;
                        offer(s);
                        break;
                    }
                }
                out.add(found);
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] kind = new String[q];
        int[] a = new int[q], b = new int[q];
        for (int i = 0; i < q; i++) {
            kind[i] = in.next();
            if (!kind[i].equals("BUY")) a[i] = in.nextInt();
            if (kind[i].equals("ADD") || kind[i].equals("PRICE")) b[i] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (String line : runStore(q, kind, a, b)) text.append(line).append('\n');
        System.out.print(text);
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
