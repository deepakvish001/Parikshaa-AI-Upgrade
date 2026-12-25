import java.io.*;
import java.util.*;

public class Main {
    // Each op is {t, v}. Return the codes found by the picks.
    static List<Integer> shelf(int[][] ops) {
        int[] code = new int[ops.length], slot = new int[ops.length];
        int size = 0;
        List<List<Integer>> places = new ArrayList<>();
        for (int x = 0; x <= 100000; x++) places.add(new ArrayList<>());
        List<Integer> out = new ArrayList<>();
        for (int[] op : ops) {
            int v = op[1];
            if (op[0] == 1) {
                code[size] = v;
                slot[size] = places.get(v).size();
                places.get(v).add(size++);  // viz: add
            } else if (op[0] == 2) {
                List<Integer> mine = places.get(v);
                if (mine.isEmpty()) continue;
                int hole = mine.remove(mine.size() - 1);
                size--;
                if (hole < size) {
                    code[hole] = code[size];
                    slot[hole] = slot[size];
                    places.get(code[hole]).set(slot[hole], hole);  // viz: sell
                }
            } else {
                out.add(code[v]);  // viz: pick
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int[][] ops = new int[q][2];
        for (int[] op : ops) {
            op[0] = in.nextInt();
            op[1] = in.nextInt();
        }
        StringBuilder sb = new StringBuilder();
        for (int x : shelf(ops)) sb.append(x).append('\n');
        System.out.print(sb);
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
