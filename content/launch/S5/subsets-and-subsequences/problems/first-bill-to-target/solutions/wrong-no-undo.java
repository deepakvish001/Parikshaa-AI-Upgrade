import java.io.*;
import java.util.*;

public class Main {
    // Wrong: when "take note i" fails, it goes on to "skip note i" without removing i + 1
    // from cur. The sum is right (sum is a parameter), but the printed list still holds
    // the indices of notes that were tried and dropped.
    static boolean findFirst(int[] a, int i, int sum, int k, ArrayList<Integer> cur) {
        if (i == a.length) return sum == k;
        cur.add(i + 1);
        if (findFirst(a, i + 1, sum + a[i], k, cur)) return true;
        return findFirst(a, i + 1, sum, k, cur);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            st.nextToken();
            int n = (int) st.nval;
            st.nextToken();
            int k = (int) st.nval;
            int[] a = new int[n];
            for (int j = 0; j < n; j++) {
                st.nextToken();
                a[j] = (int) st.nval;
            }
            ArrayList<Integer> cur = new ArrayList<>();
            if (findFirst(a, 0, 0, k, cur)) {
                for (int j = 0; j < cur.size(); j++) {
                    if (j > 0) out.append(' ');
                    out.append(cur.get(j));
                }
                out.append('\n');
            } else {
                out.append("-1\n");
            }
        }
        System.out.print(out);
    }
}
