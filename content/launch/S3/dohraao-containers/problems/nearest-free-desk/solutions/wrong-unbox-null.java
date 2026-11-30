import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        String sheet = br.readLine().trim();
        TreeSet<Integer> freeDesks = new TreeSet<>();
        for (int d = 1; d <= n; d++)
            if (sheet.charAt(d - 1) == '.') freeDesks.add(d);
        StringBuilder out = new StringBuilder();
        // Bug: floor and ceiling return an Integer that is null when there is no free desk on
        // that side. Storing it straight into an int unboxes null and throws NullPointerException:
        // when desks 1, 2 and 3 are taken, near 1 has no free desk below it.
        for (int k = 0; k < q; k++) {
            st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("take")) {
                freeDesks.remove(x);
            } else if (op.equals("free")) {
                freeDesks.add(x);
            } else if (freeDesks.isEmpty()) {
                out.append("NONE\n");
            } else {
                int lo = freeDesks.floor(x), hi = freeDesks.ceiling(x);
                out.append(x - lo <= hi - x ? lo : hi).append('\n');
            }
        }
        System.out.print(out);
    }
}
