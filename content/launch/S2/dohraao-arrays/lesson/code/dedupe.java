import java.io.*;
import java.util.*;

public class Main {
    // Read until the end of input; keep only the first copy of each value (values 0..1000), in order.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        ArrayList<Integer> out = new ArrayList<>();
        boolean[] seen = new boolean[1001];
        while (in.nextToken() != StreamTokenizer.TT_EOF) {
            int x = (int) in.nval;
            if (!seen[x]) {
                seen[x] = true;
                out.add(x);
            }
        }
        StringBuilder sb = new StringBuilder(out.size() + ":");
        for (int v : out) sb.append(' ').append(v);
        System.out.println(sb);
    }
}
