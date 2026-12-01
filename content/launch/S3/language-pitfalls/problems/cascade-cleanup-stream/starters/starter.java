import java.io.*;
import java.util.*;

public class Main {
    // The contest template: a StreamTokenizer, 1 answer per order, 1 StringBuilder printed once.
    // Never remove from a collection inside a for-each over it, and prefer your own stack to recursion.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int m = (int) in.nval;
        int[] par = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            in.nextToken();
            par[i] = (int) in.nval;
        }
        StringBuilder sb = new StringBuilder();
        while (m-- > 0) {
            in.nextToken();
            int t = (int) in.nval;
            int v = 0;
            if (t != 2) {
                in.nextToken();
                v = (int) in.nval;
            }
            long res = 0;  // TODO: answer order t (1: close v, 2: open records, 3: open children of v)
            sb.append(res).append('\n');
        }
        System.out.print(sb);
    }
}
