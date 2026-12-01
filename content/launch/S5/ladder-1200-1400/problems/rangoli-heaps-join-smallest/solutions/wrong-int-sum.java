import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the weights and the total in int. A heap of all 100000 bags can weigh about
    // 10^11, and the total cost about 10^16, far beyond 2147483647.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] val = new int[n];
        for (int i = 0; i < n; i++) { in.nextToken(); val[i] = (int) in.nval; }
        int[] prv = new int[n], nxt = new int[n];
        for (int i = 0; i < n; i++) { prv[i] = i - 1; nxt[i] = (i + 1 < n) ? i + 1 : -1; }
        boolean[] alive = new boolean[n];
        Arrays.fill(alive, true);
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        for (int i = 0; i + 1 < n; i++) heap.add(new int[] {val[i] + val[i + 1], i, i + 1});
        int total = 0, joins = 0;
        while (joins < n - 1 && !heap.isEmpty()) {
            int[] e = heap.poll();
            int s = e[0], l = e[1], r = e[2];
            if (!alive[l] || !alive[r] || nxt[l] != r || val[l] + val[r] != s) continue;
            val[l] = s;
            alive[r] = false;
            nxt[l] = nxt[r];
            if (nxt[r] != -1) prv[nxt[r]] = l;
            total += s;
            joins++;
            if (prv[l] != -1) heap.add(new int[] {val[prv[l]] + s, prv[l], l});
            if (nxt[l] != -1) heap.add(new int[] {s + val[nxt[l]], l, nxt[l]});
        }
        System.out.println(total);
    }
}
