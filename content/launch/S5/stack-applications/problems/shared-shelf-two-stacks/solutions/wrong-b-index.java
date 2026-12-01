import java.io.*;
import java.util.*;

public class Main {
    // Wrong: when Bilal takes a book it reads a[cap - sb] AFTER lowering sb, one slot too far
    // to the right. With one book on Bilal's side that is a[cap], which throws
    // ArrayIndexOutOfBoundsException.
    static int[] a;
    static int cap = 0, sa = 0, sb = 0;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer tk = new StringTokenizer(br.readLine());
        cap = Integer.parseInt(tk.nextToken());
        int q = Integer.parseInt(tk.nextToken());
        a = new int[cap];
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            tk = new StringTokenizer(br.readLine());
            String cmd = tk.nextToken();
            int side = tk.nextToken().equals("A") ? 0 : 1;
            if (cmd.equals("put")) {
                int x = Integer.parseInt(tk.nextToken());
                if (sa + sb == cap) { out.append("FULL\n"); continue; }
                if (side == 0) a[sa++] = x;
                else a[cap - 1 - sb++] = x;
                out.append("OK\n");
            } else {
                if ((side == 0 ? sa : sb) == 0) { out.append("EMPTY\n"); continue; }
                if (side == 0) out.append(a[--sa]).append('\n');
                else { sb--; out.append(a[cap - sb]).append('\n'); }
            }
        }
        System.out.print(out);
    }
}
