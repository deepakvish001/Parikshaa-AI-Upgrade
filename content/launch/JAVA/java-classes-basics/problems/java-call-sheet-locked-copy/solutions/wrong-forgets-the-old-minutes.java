import java.io.*;
import java.util.*;

public class Main {
    static void print(StringBuilder out, CallSheet sheet, int n) {
        int[] all = sheet.minutes();
        for (int i = 0; i < n; i++) out.append(all[i]).append(i + 1 < n ? " " : "\n");
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), limit = in.nextInt(), q = in.nextInt();
        int[] plan = new int[n];
        for (int i = 0; i < n; i++) plan[i] = in.nextInt();
        CallSheet first = new CallSheet(plan, limit);
        CallSheet second = new CallSheet(plan, limit);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            int t = in.nextInt(), i = in.nextInt() - 1, m = in.nextInt();
            if (t == 1 || t == 4) {
                CallSheet sheet = t == 1 ? first : second;
                boolean ok = sheet.change(i, m);
                out.append(ok ? "yes " : "no ").append(sheet.minute(i)).append(' ').append(sheet.total());
            } else {
                if (t == 2) plan[i] = m;
                else first.minutes()[i] = m;
                out.append(first.minute(i)).append(' ').append(first.total());
            }
            out.append('\n');
        }
        print(out, first, n);
        print(out, second, n);
        System.out.print(out);
    }
}

class CallSheet {
    private final int[] scenes;
    private final int limit;
    private int sum;

    CallSheet(int[] minutes, int limit) {
        this.scenes = minutes.clone();
        this.limit = limit;
        for (int x : scenes) sum += x;
    }

    boolean change(int i, int m) {
        long next = (long) sum - scenes[i] + m;
        if ((long) sum + m > limit) return false;
        sum = (int) next;
        scenes[i] = m;
        return true;
    }

    int minute(int i) {
        return scenes[i];
    }

    int total() {
        return sum;
    }

    int[] minutes() {
        return scenes.clone();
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
