import java.io.*;
import java.util.*;

public class Main {
    // Wrong: best is set to 0 once, before all rows, and never reset, so a short row after a tall row repeats the old maximum.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(br.readLine());
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        int best = 0;
        for (int start = 0; start < n; start += k) {
            for (int j = start; j < Math.min(start + k, n); j++)
                if (h[j] > best) best = h[j];
            if (start > 0) out.append(' ');
            out.append(best);
        }
        System.out.println(out);
    }
}
