import java.io.*;
import java.util.*;

public class Main {
    // Return {shop, total, customers} rows in rank order, at most k of them.
    static List<long[]> shopRanking(int k, int w, int[] time, int[] payer, int[] shop, int[] amount) {
        HashMap<String, Integer> last = new HashMap<>();
        HashMap<Integer, Long> total = new HashMap<>();
        HashMap<Integer, HashSet<Integer>> people = new HashMap<>();
        for (int i = 0; i < time.length; i++) {
            String key = payer[i] + "," + shop[i] + "," + amount[i];
            Integer seen = last.get(key);
            if (seen == null || time[i] - seen > w) {
                last.put(key, time[i]);
                total.merge(shop[i], (long) amount[i], Long::sum);  // viz: count
                people.computeIfAbsent(shop[i], x -> new HashSet<>()).add(payer[i]);
            }
        }
        List<long[]> rows = new ArrayList<>();
        for (int s : total.keySet()) rows.add(new long[] {s, total.get(s), people.get(s).size()});
        rows.sort((a, b) -> a[1] != b[1] ? Long.compare(b[1], a[1]) : a[2] != b[2] ? Long.compare(b[2], a[2]) : Long.compare(a[0], b[0]));
        return rows.size() > k ? rows.subList(0, k) : rows;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), w = in.nextInt();
        int[] time = new int[n], payer = new int[n], shop = new int[n], amount = new int[n];
        for (int i = 0; i < n; i++) {
            time[i] = in.nextInt();
            payer[i] = in.nextInt();
            shop[i] = in.nextInt();
            amount[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long[] r : shopRanking(k, w, time, payer, shop, amount)) out.append(r[0]).append(' ').append(r[1]).append(' ').append(r[2]).append('\n');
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
