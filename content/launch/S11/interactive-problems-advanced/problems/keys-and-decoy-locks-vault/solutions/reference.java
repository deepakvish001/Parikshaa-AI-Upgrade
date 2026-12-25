import java.io.*;
import java.util.*;

public class Main {
    static int[] keySize, lockSize;
    static long used = 0, limit = 0;

    static int ask(int i, int j) {
        if (++used > limit) {
            System.out.println("Too many questions");
            System.exit(0);
        }
        return Integer.compare(keySize[i - 1], lockSize[j - 1]);
    }

    static int[] matchKeys(int n, int m) {
        Random rng = new Random(20260);
        int[] answer = new int[n];
        int[] keys = new int[n];
        int[] locks = new int[m];
        for (int i = 0; i < n; i++) keys[i] = i + 1;
        for (int j = 0; j < m; j++) locks[j] = j + 1;
        ArrayList<int[][]> work = new ArrayList<>();
        work.add(new int[][] {keys, locks});
        while (!work.isEmpty()) {
            int[][] part = work.remove(work.size() - 1);
            if (part[0].length == 0) continue;
            int pivot = part[0][rng.nextInt(part[0].length)];
            int[] smallLocks = new int[part[1].length];
            int[] bigLocks = new int[part[1].length];
            int sl = 0, bl = 0, partner = 0;
            for (int j : part[1]) {
                int r = ask(pivot, j);
                if (r > 0) smallLocks[sl++] = j;
                else if (r < 0) bigLocks[bl++] = j;
                else partner = j;
            }
            answer[pivot - 1] = partner;  // viz: pair
            int[] smallKeys = new int[part[0].length];
            int[] bigKeys = new int[part[0].length];
            int sk = 0, bk = 0;
            for (int i : part[0]) {
                if (i == pivot) continue;
                if (ask(i, partner) < 0) smallKeys[sk++] = i;
                else bigKeys[bk++] = i;
            }
            work.add(new int[][] {Arrays.copyOf(smallKeys, sk), Arrays.copyOf(smallLocks, sl)});
            work.add(new int[][] {Arrays.copyOf(bigKeys, bk), Arrays.copyOf(bigLocks, bl)});  // viz: split
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        keySize = new int[n];
        lockSize = new int[m];
        for (int i = 0; i < n; i++) keySize[i] = in.nextInt();
        for (int j = 0; j < m; j++) lockSize[j] = in.nextInt();
        limit = 3L * (n + m) * (32 - Integer.numberOfLeadingZeros(n));
        int[] answer = matchKeys(n, m);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 == n ? "" : " ");
        System.out.println(out);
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
