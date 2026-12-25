import java.io.*;
import java.util.*;

public class Main {
    static final long WALL = 1000000000000L;

    static boolean enough(int need, int[] sacks, int[] amount, char[] letter, int[] turns) {
        // even groups are zeros, odd groups are ones; walls of zeros stand at both ends
        int m = sacks.length, g = 1;
        long[] size = new long[m + 2], start = new long[m + 2];
        size[0] = WALL;
        start[0] = 1 - WALL;
        long at = 1;
        for (int i = 0; i < m; i++) {
            if ((sacks[i] >= need) == (g % 2 == 1)) {
                size[g] = amount[i];
                start[g++] = at;
            } else {
                size[g - 1] += amount[i];
            }
            at += amount[i];
        }
        if (g % 2 == 1) {
            size[g - 1] += WALL;
        } else {
            size[g] = WALL;
            start[g++] = at;
        }
        int[] before = new int[g], after = new int[g];
        boolean[] gone = new boolean[g];
        List<PriorityQueue<Long>> heaps = List.of(new PriorityQueue<>(), new PriorityQueue<>());
        for (int i = 0; i < g; i++) {
            before[i] = i - 1;
            after[i] = i + 1;
            if (i > 0 && i < g - 1) heaps.get(i % 2).add(size[i] << 16 | i);
        }
        long won = 0, lost = 0;
        for (int j = letter.length - 1; j >= 0; j--) {
            int kind = letter[j] == 'A' ? 0 : 1;
            if (kind == 0) {
                won += turns[j];  // viz: grow
            } else {
                lost += turns[j];  // viz: shrink
            }
            long shift = kind == 0 ? won - lost : lost - won;
            PriorityQueue<Long> heap = heaps.get(kind);
            while (!heap.isEmpty() && heap.peek() >> 16 <= shift) {
                long item = heap.poll();
                int i = (int) (item & 65535);
                if (gone[i] || size[i] != item >> 16) continue;
                int left = before[i], right = after[i];
                gone[i] = true;
                gone[right] = true;
                size[left] += size[i] + size[right];
                after[left] = after[right];
                if (after[left] < g) before[after[left]] = left;
                if (size[left] < WALL / 2) heaps.get(1 - kind).add(size[left] << 16 | left);
            }
        }
        int i = 0;
        while (after[i] < g && start[after[i]] - (after[i] % 2 == 1 ? won : lost) <= 1) i = after[i];
        return i % 2 == 1;
    }

    // block i: amount[i] forts with sacks[i] each; order j: letter[j] has turns[j] turns. Return the last store.
    static int lastStore(int[] sacks, int[] amount, char[] letter, int[] turns) {
        int[] values = Arrays.stream(sacks).sorted().distinct().toArray();
        int lo = 0, hi = values.length - 1;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (enough(values[mid], sacks, amount, letter, turns)) {
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        return values[lo];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), k = in.nextInt();
        int[] sacks = new int[m], amount = new int[m], turns = new int[k];
        char[] letter = new char[k];
        for (int i = 0; i < m; i++) {
            sacks[i] = in.nextInt();
            amount[i] = in.nextInt();
        }
        for (int j = 0; j < k; j++) {
            letter[j] = in.next().charAt(0);
            turns[j] = in.nextInt();
        }
        System.out.println(lastStore(sacks, amount, letter, turns));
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
