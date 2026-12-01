import java.io.*;
import java.util.*;

// Wrong: makes the end of the range by adding 1 to the last letter of p ("ka" -> "kb"), which is a
// fine idea, but when the last letter is 'z' it decides "there is no next letter" and counts up to
// the end of the diary, so every later name is counted too.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        String[] a = new String[n];
        for (int i = 0; i < n; i++) a[i] = in.next();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String p = in.next();
            int L = first(a, p);
            int R;
            char last = p.charAt(p.length() - 1);
            if (last == 'z') R = n;
            else R = first(a, p.substring(0, p.length() - 1) + (char) (last + 1));
            out.append(R - L).append('\n');
        }
        System.out.print(out);
    }

    static int first(String[] a, String key) {
        int lo = 0, hi = a.length - 1, ans = a.length;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid].compareTo(key) >= 0) { ans = mid; hi = mid - 1; } else lo = mid + 1;
        }
        return ans;
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
