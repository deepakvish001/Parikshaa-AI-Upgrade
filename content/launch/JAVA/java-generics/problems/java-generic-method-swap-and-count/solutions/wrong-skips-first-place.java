import java.io.*;
import java.util.*;

public class Main {
    static <T> void swap(T[] items, int i, int j) {
        T held = items[i];
        items[i] = items[j];
        items[j] = held;
    }

    static <T> int count(T[] items, T wanted) {
        int found = 0;
        for (int k = 1; k < items.length; k++) {
            if (items[k].equals(wanted)) found++;
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        String[] names = new String[n];
        Integer[] numbers = new Integer[n];
        for (int k = 0; k < n; k++) names[k] = in.next();
        for (int k = 0; k < n; k++) numbers[k] = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String cmd = in.next();
            int list = in.nextInt();
            if (cmd.equals("swap")) {
                int i = in.nextInt() - 1;
                int j = in.nextInt() - 1;
                if (list == 1) swap(names, i, j);
                else swap(numbers, i, j);
            } else if (list == 1) {
                out.append(count(names, in.next())).append('\n');
            } else {
                out.append(count(numbers, in.nextInt())).append('\n');
            }
        }
        out.append(String.join(" ", names)).append('\n');
        for (int k = 0; k < n; k++) out.append(numbers[k]).append(k + 1 < n ? " " : "\n");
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
