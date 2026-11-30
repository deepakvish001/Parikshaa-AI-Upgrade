import java.io.*;
import java.util.*;

public class Main {
    // Bug: treats Collections.rotate(list, k) as a left rotation. A positive distance moves
    // every element to a HIGHER index (a right rotation), so every rotl goes the wrong way;
    // rotr happens to be right.
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(in.readLine());
        int n = Integer.parseInt(st.nextToken()), q = Integer.parseInt(st.nextToken());
        st = new StringTokenizer(in.readLine());
        List<Integer> shelf = new ArrayList<>(n);
        for (int i = 0; i < n; i++) shelf.add(Integer.parseInt(st.nextToken()));
        for (int j = 0; j < q; j++) {
            st = new StringTokenizer(in.readLine());
            String op = st.nextToken();
            if (op.equals("rev")) {
                int l = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
                Collections.reverse(shelf.subList(l - 1, r));
            } else {
                int k = Integer.parseInt(st.nextToken());
                Collections.rotate(shelf, k);
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(shelf.get(i));
        }
        System.out.println(out);
    }
}
