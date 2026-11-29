import java.io.*;
import java.util.*;

public class Main {
    // Bug: the fields are int, so a * o.b is computed in 32 bits. 10^9 * 10^9 = 10^18 wraps
    // around (Java keeps only the low 32 bits) and the comparison gets a random sign.
    static class Frac implements Comparable<Frac> {
        int a, b, id;

        Frac(int a, int b, int id) {
            this.a = a;
            this.b = b;
            this.id = id;
        }

        public int compareTo(Frac o) {
            int left = a * o.b, right = o.a * b;
            if (left != right) return Integer.compare(left, right);
            return Integer.compare(id, o.id);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Frac[] f = new Frac[n];
        for (int k = 0; k < n; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            f[k] = new Frac(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()), k + 1);
        }
        Arrays.sort(f);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(f[k].id);
        }
        System.out.println(out);
    }
}
