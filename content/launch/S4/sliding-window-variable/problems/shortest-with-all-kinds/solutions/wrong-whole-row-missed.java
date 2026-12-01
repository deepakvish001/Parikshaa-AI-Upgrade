import java.io.*;
import java.util.*;

// Mistake: starts the best length at n ("no block is longer than the row") with no block stored,
// and only takes a strictly shorter block. When the whole row is the only block with every
// sweet, nothing is ever stored and it prints 0 and n - 1.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int n = (int) st.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) { st.nextToken(); a[i] = (int) st.nval; }
        HashSet<Integer> all = new HashSet<>();
        for (int x : a) all.add(x);
        int k = all.size();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        int bestLen = n, bestL = -1, l = 0;
        for (int r = 0; r < n; r++) {
            cnt.merge(a[r], 1, Integer::sum);
            while (cnt.size() == k) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                if (cnt.merge(a[l], -1, Integer::sum) == 0) cnt.remove(a[l]);
                l++;
            }
        }
        System.out.println((bestL + 1) + " " + (bestL + bestLen));
    }
}
