import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        Farm farm = new Farm(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int op = in.nextInt();
            if (op == 1) {
                int l = in.nextInt(), r = in.nextInt();
                out.append(farm.sow(l, r, in.nextInt()));
            } else if (op == 2) {
                int i = in.nextInt();
                out.append(farm.water(i, in.nextInt()));
            } else if (op == 3) {
                int i = in.nextInt(), j = in.nextInt();
                farm.swap(i, j);
                out.append(farm.days(i)).append(' ').append(farm.days(j));
            } else {
                out.append(farm.harvest());
            }
            out.append('\n');
        }
        for (int i = 1; i <= n; i++) out.append(farm.days(i)).append(i < n ? " " : "\n");
        System.out.print(out);
    }
}

// Write the classes Crop and Farm here.
class Farm {
    Farm(int n) {}
    int sow(int l, int r, int days) { return 0; }
    int water(int i, int w) { return -1; }
    void swap(int i, int j) {}
    int harvest() { return 0; }
    int days(int i) { return -1; }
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
