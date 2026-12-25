import java.io.*;
import java.util.*;

public class Main {
    // fights[i] is {u, v}. Return {vet, sunny}.
    static int[] splitYards(int n, int[][] fights) {
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i <= n; i++) adj.add(new ArrayList<>());
        for (int[] f : fights) {
            adj.get(f[0]).add(f[1]);
            adj.get(f[1]).add(f[0]);
        }
        int[] side = new int[n + 1], group = new int[n];
        Arrays.fill(side, -1);
        int vet = 0, sunny = 0;
        for (int s = 1; s <= n; s++) {
            if (side[s] >= 0) continue;
            side[s] = 0;
            group[0] = s;
            int size = 1;
            int[] colours = {1, 0};
            boolean ok = true;
            for (int i = 0; i < size; i++) {
                int x = group[i];
                for (int y : adj.get(x)) {
                    if (side[y] < 0) {
                        side[y] = 1 - side[x];
                        colours[side[y]]++;
                        group[size++] = y;  // viz: paint
                    } else if (side[y] == side[x]) {
                        ok = false;
                    }
                }
            }
            if (ok) sunny += Math.max(colours[0], colours[1]);
            else vet += size;
        }
        return new int[] {vet, sunny};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[][] fights = new int[m][2];
        for (int[] f : fights) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        int[] a = splitYards(n, fights);
        System.out.println(a[0] + " " + a[1]);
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
