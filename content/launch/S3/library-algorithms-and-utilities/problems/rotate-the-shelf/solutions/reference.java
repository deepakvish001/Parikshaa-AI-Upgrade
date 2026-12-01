import java.io.*;
import java.util.*;

public class Main {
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
                // subList(l - 1, r) is a view of positions l..r; reversing it changes the shelf.
                Collections.reverse(shelf.subList(l - 1, r));                     // viz: rev
            } else {
                int k = (int) (Long.parseLong(st.nextToken()) % n);
                // Collections.rotate(list, d) moves the element at i to (i + d) mod n:
                // a positive d is a RIGHT rotation, so rotl needs a negative distance.
                if (op.equals("rotl")) {
                    Collections.rotate(shelf, -k);                                // viz: rotl
                } else {
                    Collections.rotate(shelf, k);                                 // viz: rotr
                }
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
