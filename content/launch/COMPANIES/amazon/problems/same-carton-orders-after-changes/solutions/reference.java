import java.io.*;
import java.util.*;

public class Main {
    // orders[i][j] = {item, qty}. Return {cartons, biggest, firstOrder}.
    static int[] packingSummary(int[][][] orders) {
        LinkedHashMap<String, int[]> group = new LinkedHashMap<>();
        for (int number = 1; number <= orders.length; number++) {
            TreeMap<Integer, Integer> total = new TreeMap<>();
            for (int[] line : orders[number - 1]) total.merge(line[0], line[1], Integer::sum);
            StringBuilder key = new StringBuilder();
            for (Map.Entry<Integer, Integer> e : total.entrySet())
                if (e.getValue() > 0) key.append(e.getKey()).append('x').append(e.getValue()).append(' ');
            if (key.length() == 0) continue;
            final int first = number;
            int[] g = group.computeIfAbsent(key.toString(), k -> new int[] {0, first});
            g[0]++;  // viz: pack
        }
        int biggest = 0, start = 0;
        for (int[] g : group.values())
            if (g[0] > biggest) {
                biggest = g[0];
                start = g[1];
            }
        return new int[] {group.size(), biggest, start};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][][] orders = new int[n][][];
        for (int i = 0; i < n; i++) {
            int s = in.nextInt();
            orders[i] = new int[s][2];
            for (int j = 0; j < s; j++) {
                orders[i][j][0] = in.nextInt();
                orders[i][j][1] = in.nextInt();
            }
        }
        int[] answer = packingSummary(orders);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
