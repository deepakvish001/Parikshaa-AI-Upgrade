import java.io.*;
import java.util.*;

public class Main {
    // Bug: the raw step is added to the position before it is reduced, in int:
    // ((idx + s) % m + m) % m. Each step fits in an int, but idx + s does not when
    // s is close to 2147483647, so the sum wraps to a negative number and the
    // remainder is wrong (unless m happens to divide 2^32).
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(n > 1 ? br.readLine() : "");
        ArrayList<Integer> kids = new ArrayList<>();
        for (int i = 1; i <= n; i++) kids.add(i);
        int idx = 0;
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n - 1; j++) {
            int s = Integer.parseInt(st.nextToken());
            int m = kids.size();
            idx = ((idx + s) % m + m) % m;
            if (j > 0) out.append(' ');
            out.append(kids.remove(idx));
            if (idx == kids.size()) idx = 0;
        }
        out.append('\n').append(kids.get(0)).append('\n');
        System.out.print(out);
    }
}
