import java.util.*;

public class Main {
    // Worked example 2: permutations + pruning. Arrange 1..n in a row so that
    // every two neighbours add up to a prime. The row starts with 1.
    static int n;
    static ArrayList<Integer> row = new ArrayList<>();
    static ArrayList<Integer> firstRow = new ArrayList<>();
    static boolean[] used;
    static long found, calls;

    static boolean isPrime(int x) {
        if (x < 2) return false;
        for (int d = 2; d * d <= x; d++)
            if (x % d == 0) return false;
        return true;
    }

    static void place(int pos) {
        calls++;
        if (pos == n) {
            found++;
            if (found == 1) firstRow = new ArrayList<>(row); // keep a COPY of the first one
            return;
        }
        for (int v = 2; v <= n; v++) {
            if (used[v]) continue;
            if (!isPrime(row.get(row.size() - 1) + v)) continue; // prune: bad pair now
            used[v] = true; row.add(v);                          // choose
            place(pos + 1);                                      // explore
            row.remove(row.size() - 1); used[v] = false;         // unchoose
        }
    }

    public static void main(String[] args) {
        for (n = 4; n <= 10; n += 2) {
            row.clear(); row.add(1);
            used = new boolean[n + 1];
            used[1] = true;
            found = 0; calls = 0;
            place(1);
            StringBuilder sb = new StringBuilder();
            sb.append("n = ").append(n).append(": rows ").append(found).append(", calls ").append(calls).append(", first");
            for (int x : firstRow) sb.append(" ").append(x);
            System.out.println(sb);
        }
    }
}
