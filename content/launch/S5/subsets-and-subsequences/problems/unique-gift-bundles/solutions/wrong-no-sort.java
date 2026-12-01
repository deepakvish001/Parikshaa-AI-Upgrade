import java.io.*;
import java.util.*;

public class Main {
    // Wrong: forgets Arrays.sort(a). The skip "a[i] == a[i - 1]" only works when equal
    // prices sit side by side, and "break" only works when later prices are bigger.
    // Unsorted, the same bundle comes out more than once (as 2 1 and 1 2), lines are not
    // sorted, and the break throws away bundles.
    static int found = 0;

    static void buildBundles(int[] a, int start, int left, ArrayList<Integer> cur, StringBuilder out) {
        if (left == 0) {
            for (int j = 0; j < cur.size(); j++) {
                if (j > 0) out.append(' ');
                out.append(cur.get(j));
            }
            out.append('\n');
            found++;
            return;
        }
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;
            if (a[i] > left) break;
            cur.add(a[i]);
            buildBundles(a, i + 1, left - a[i], cur, out);
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] a = new int[n];
        for (int j = 0; j < n; j++) a[j] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        buildBundles(a, 0, k, new ArrayList<>(), out);
        out.append(found).append('\n');
        System.out.print(out);
    }
}
