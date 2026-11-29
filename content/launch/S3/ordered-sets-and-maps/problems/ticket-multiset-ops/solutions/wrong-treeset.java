import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps the tickets in a TreeSet<Integer>. A set keeps each price once, so a 2nd
    // ticket at the same price is lost: count prints at most 1 and a 2nd sell says NO.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        TreeSet<Integer> desk = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) {
                desk.add(x);
            } else if (op.equals("sell")) {
                out.append(desk.remove(x) ? "YES\n" : "NO\n");
            } else if (op.equals("count")) {
                out.append(desk.contains(x) ? 1 : 0).append('\n');
            } else {
                Integer up = desk.higher(x);
                out.append(up == null ? "NONE" : up.toString()).append('\n');
            }
        }
        System.out.print(out);
    }
}
