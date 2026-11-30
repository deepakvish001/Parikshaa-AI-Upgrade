import java.io.*;
import java.util.*;

public class Main {
    // Bug: int c = box.get(t). For a name that is not in the map, get() returns null, and
    // unboxing null into an int throws a NullPointerException.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        HashMap<String, Integer> box = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String cmd = st.nextToken();
            if (cmd.equals("give")) {
                String t = st.nextToken();
                int x = Integer.parseInt(st.nextToken());
                box.merge(t, x, Integer::sum);
            } else if (cmd.equals("take")) {
                String t = st.nextToken();
                int x = Integer.parseInt(st.nextToken());
                int have = box.get(t);
                int got = Math.min(have, x);
                if (have - got == 0) box.remove(t);
                else box.put(t, have - got);
                out.append(got).append('\n');
            } else if (cmd.equals("ask")) {
                String t = st.nextToken();
                int c = box.get(t);
                out.append(c).append('\n');
            } else {
                out.append(box.size()).append('\n');
            }
        }
        System.out.print(out);
    }
}
