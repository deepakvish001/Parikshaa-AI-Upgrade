import java.io.*;
import java.util.*;

public class Main {
    // which parities (bit 0: even, bit 1: odd) of d have b[i] = a[(i + d) % n] for all i
    static int turns(int[] a, int[] b) {
        int n = a.length, mask = 0;
        int[] fail = new int[n];
        for (int i = 1, k = 0; i < n; i++) {
            while (k > 0 && b[i] != b[k]) k = fail[k - 1];
            if (b[i] == b[k]) k++;
            fail[i] = k;
        }
        for (int i = 0, k = 0; i < 2 * n - 1; i++) {
            int v = a[i % n];
            while (k > 0 && (k == n || v != b[k])) k = fail[k - 1];
            if (v == b[k]) k++;
            if (k == n) mask |= 1 << (i - n + 1) % 2;
        }
        return mask;
    }

    static int[] reversed(int[] a) {
        int[] r = new int[a.length];
        for (int i = 0; i < a.length; i++) r[i] = a[a.length - 1 - i];
        return r;
    }

    static boolean sameCards(int[] a, int[] b) {
        int[] x = a.clone(), y = b.clone();
        Arrays.sort(x);
        Arrays.sort(y);
        return Arrays.equals(x, y);
    }

    // which parities of swaps turn a into b (the cards are the same); both if two cards are equal
    static int parities(int[] a, int[] b) {
        int n = a.length, odd = 0;
        HashMap<Integer, Integer> place = new HashMap<>();
        for (int i = 0; i < n; i++) place.put(a[i], i);
        if (place.size() < n) return 3;
        boolean[] seen = new boolean[n];
        for (int start = 0; start < n; start++) {
            int i = start, length = 0;
            while (!seen[i]) {
                seen[i] = true;  // viz: walk
                i = place.get(b[i]);
                length++;
            }
            if (length > 0) odd ^= (length - 1) % 2;
        }
        return 1 << odd;
    }

    // Return true if row a can become row b by reversing windows of exactly k cards.
    static boolean canReach(int k, int[] a, int[] b) {
        int n = a.length;
        if (Arrays.equals(a, b)) return true;
        if (n == k) return Arrays.equals(b, reversed(a));
        if (n == k + 1) {
            int straight = turns(a, b), mirror = turns(reversed(a), b);
            if (n % 2 == 1) return straight + mirror > 0;
            return (straight & 1) != 0 || (mirror & 2) != 0;
        }
        if (k % 2 == 0) {
            if (!sameCards(a, b)) return false;
            return k % 4 == 2 || (parities(a, b) & 1) != 0;
        }
        int[] a1 = new int[(n + 1) / 2], b1 = new int[(n + 1) / 2], a2 = new int[n / 2], b2 = new int[n / 2];
        for (int i = 0; i < n; i++) {
            (i % 2 == 0 ? a1 : a2)[i / 2] = a[i];
            (i % 2 == 0 ? b1 : b2)[i / 2] = b[i];
        }
        if (!sameCards(a1, b1) || !sameCards(a2, b2)) return false;
        int first = parities(a1, b1);
        if (n == k + 2 && k < 3) {
            int m = a2.length, allowed = 0;
            int straight = turns(a2, b2), mirror = turns(reversed(a2), b2);
            for (int d = 0; d < 2; d++) {
                if ((straight >> d & 1) != 0) allowed |= 1 << d * (m - 1) % 2;
                if ((mirror >> d & 1) != 0) allowed |= 1 << ((m - 1) / 2 + d * (m - 1)) % 2;
            }
            return (first & allowed) != 0;
        }
        if (k % 4 == 3) return true;
        int second = parities(a2, b2);
        if (k % 8 == 1) return (first & 1) != 0 && (second & 1) != 0;
        return (first & second) != 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), k = in.nextInt();
            int[] a = new int[n], b = new int[n];
            for (int i = 0; i < n; i++) a[i] = in.nextInt();
            for (int i = 0; i < n; i++) b[i] = in.nextInt();
            out.append(canReach(k, a, b) ? "YES\n" : "NO\n");
        }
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
