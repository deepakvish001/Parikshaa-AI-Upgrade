import java.io.*;
import java.util.*;

public class Main {
    static final int LIMITQ = 26;
    static int codeX = 0, lieAt = 0, used = 0;
    static ArrayList<int[]> truthParts;

    static ArrayList<int[]> keepParts(ArrayList<int[]> parts, int m, boolean yes) {
        ArrayList<int[]> out = new ArrayList<>();
        for (int[] p : parts) {
            if (p[0] <= m) {
                int c = p[2] + (yes ? 0 : 1);
                if (c <= 1) out.add(new int[] {p[0], Math.min(p[1], m), c});
            }
            if (p[1] > m) {
                int c = p[2] + (yes ? 1 : 0);
                if (c <= 1) out.add(new int[] {Math.max(p[0], m + 1), p[1], c});
            }
        }
        return out;
    }

    static long weightOf(ArrayList<int[]> parts, long rem) {
        long sum = 0;
        for (int[] p : parts) sum += (p[1] - p[0] + 1L) * (p[2] == 1 ? 1 : rem);
        return sum;
    }

    static boolean ask(int m) {
        if (used >= LIMITQ) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        used++;
        boolean answer;
        if (codeX != 0) {
            answer = (codeX <= m) != (used == lieAt);
        } else {
            long rem = Math.max(LIMITQ - used + 1, 1);
            long wa = weightOf(keepParts(truthParts, m, true), rem);
            long wb = weightOf(keepParts(truthParts, m, false), rem);
            answer = wa > wb || (wa == wb && lieAt == 1);
        }
        truthParts = keepParts(truthParts, m, answer);
        return answer;
    }

    static int findCode(int n) {
        ArrayList<int[]> parts = new ArrayList<>();
        parts.add(new int[] {1, n, 0});
        int asked = 0;
        while (true) {
            long alive = 0, clean = 0;
            for (int[] p : parts) {
                alive += p[1] - p[0] + 1;
                if (p[2] == 0) clean += p[1] - p[0] + 1;
            }
            if (alive <= 1) break;
            long rem = Math.max(LIMITQ - asked, 1);
            long total = 0;
            for (int[] p : parts) total += (p[1] - p[0] + 1L) * (p[2] == 1 ? 1 : rem + 1);
            long doneClean = 0, doneLied = 0;
            int m = 1;
            for (int[] p : parts) {
                long length = p[1] - p[0] + 1;
                long step = p[2] == 1 ? 1 : rem - 1;
                long before = doneClean * rem + doneLied + (clean - doneClean);
                if (2 * (before + length * step) >= total) {
                    long k = 1;
                    if (step != 0) k = Math.max(1L, (total - 2 * before + 2 * step - 1) / (2 * step));
                    long yes = before + k * step;
                    m = (int) (p[0] + k - 1);
                    if (m > 1 && Math.abs(2 * (yes - step) - total) <= Math.abs(2 * yes - total)) m--;
                    break;
                }
                if (p[2] == 1) doneLied += length;
                else doneClean += length;
            }
            boolean answer = ask(m);  // viz: ask
            parts = keepParts(parts, m, answer);
            asked++;
        }
        return parts.get(0)[0];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        while (t-- > 0) {
            int n = in.nextInt();
            codeX = in.nextInt();
            lieAt = in.nextInt();
            used = 0;
            truthParts = new ArrayList<>();
            truthParts.add(new int[] {1, n, 0});
            int found = findCode(n);
            if (codeX != 0) System.out.println(found);
            else System.out.println(truthParts.size() == 1 && truthParts.get(0)[0] == found && truthParts.get(0)[1] == found ? "sure" : "not sure");
        }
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
