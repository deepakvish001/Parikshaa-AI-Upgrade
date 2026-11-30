import java.io.*;
import java.util.*;

public class Main {
    // Bug: indexOf and lastIndexOf on a subList count from the start of the VIEW, not of the
    // whole list. This prints index + 1, the place inside days l..r, and forgets to add l - 1.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in), 1 << 16));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        List<Integer> a = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a.add((int) in.nval);
        }
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int l = (int) in.nval;
            in.nextToken();
            int r = (int) in.nval;
            List<Integer> sub = a.subList(l - 1, r);
            Integer mn = Collections.min(sub);
            Integer mx = Collections.max(sub);
            int p = sub.indexOf(mn) + 1;
            int t = sub.lastIndexOf(mx) + 1;
            out.append(p).append(' ').append(t).append('\n');
        }
        System.out.print(out);
    }
}
