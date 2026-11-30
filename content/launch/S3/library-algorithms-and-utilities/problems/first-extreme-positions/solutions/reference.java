import java.io.*;
import java.util.*;

public class Main {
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
        // Collections.min/max give the VALUES only. subList(l - 1, r) is a view of days l..r
        // (no copy); indexOf finds the first copy of a value and lastIndexOf the last, both
        // counted from the start of the view, so day = l + index.
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int l = (int) in.nval;
            in.nextToken();
            int r = (int) in.nval;
            List<Integer> sub = a.subList(l - 1, r);
            Integer mn = Collections.min(sub);
            Integer mx = Collections.max(sub);
            int p = l + sub.indexOf(mn);                                       // viz: low
            int t = l + sub.lastIndexOf(mx);                                   // viz: high
            out.append(p).append(' ').append(t).append('\n');
        }
        System.out.print(out);
    }
}
