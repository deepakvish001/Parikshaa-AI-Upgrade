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

class Crop {
    private int left;

    Crop(int days) {
        left = days;
    }

    int left() {
        return left;
    }

    void water(int w) {
        left = Math.max(0, left - w);
    }
}

class Farm {
    private final Crop[] plots;

    Farm(int n) {
        plots = new Crop[n + 1];
    }

    int sow(int l, int r, int days) {
        int made = 0;
        Crop one = new Crop(days);
        for (int k = l; k <= r; k++) {
            if (plots[k] == null) {
                plots[k] = one;
                made++;
            }
        }
        return made;
    }

    int water(int i, int w) {
        if (plots[i] != null) plots[i].water(w);
        return days(i);
    }

    void swap(int i, int j) {
        Crop held = plots[i];
        plots[i] = plots[j];
        plots[j] = held;
    }

    int harvest() {
        int taken = 0;
        for (int k = 1; k < plots.length; k++) {
            if (plots[k] != null && plots[k].left() == 0) {
                plots[k] = null;
                taken++;
            }
        }
        return taken;
    }

    int days(int i) {
        return plots[i] == null ? -1 : plots[i].left();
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
