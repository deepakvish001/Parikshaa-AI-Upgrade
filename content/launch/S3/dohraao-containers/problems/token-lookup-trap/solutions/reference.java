import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        // box: token name -> count. A key stays only while its count is at least 1, so size() is
        // the number of kinds. get() returns null for a missing key: never unbox it into an int.
        HashMap<String, Integer> box = new HashMap<>(1 << 17);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("give")) {
                String t = st.nextToken();
                int x = Integer.parseInt(st.nextToken());
                box.merge(t, x, Integer::sum);                                 // viz: give
            } else if (cmd.equals("take")) {
                String t = st.nextToken();
                int x = Integer.parseInt(st.nextToken());
                Integer have = box.get(t);
                int got = 0;
                if (have != null) {
                    got = Math.min(have, x);
                    if (have - got == 0) box.remove(t);
                    else box.put(t, have - got);
                }
                out.append(got).append('\n');                                  // viz: take
            } else if (cmd.equals("ask")) {
                String t = st.nextToken();
                out.append(box.getOrDefault(t, 0)).append('\n');               // viz: ask
            } else {
                out.append(box.size()).append('\n');                           // viz: kinds
            }
        }
        System.out.print(out);
    }
}
