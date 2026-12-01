import java.io.*;
import java.util.*;

public class Main {
    static class Win {
        long l, r;
        int num;
    }

    // Bug: the comparator returns a difference. The fields are long, but compare must return an
    // int, so (int) (a.r - b.r) throws away the top 32 bits. A difference of 3 * 10^9 becomes a
    // negative int, and the window that ends later is put first.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Win[] w = new Win[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            w[i] = new Win();
            w[i].l = Long.parseLong(st.nextToken());
            w[i].r = Long.parseLong(st.nextToken());
            w[i].num = i + 1;
        }
        Arrays.sort(w, (a, b) -> {
            if (a.r != b.r) return (int) (a.r - b.r);
            if (a.l != b.l) return (int) (b.l - a.l);
            return a.num - b.num;
        });
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(w[k].num);
        }
        System.out.println(out);
    }
}
