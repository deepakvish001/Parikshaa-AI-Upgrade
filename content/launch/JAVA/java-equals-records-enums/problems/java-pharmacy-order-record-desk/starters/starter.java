import java.io.*;
import java.util.*;

// Write the enum Dept, the record Order and the class Pharmacy here.
enum Dept { ICU, WARD, OPD }
record Order(int patient, Dept dept, int[] doses) {}
class Pharmacy {
    String submit(int patient, Dept dept, int[] doses) { return "BAD"; }
    Order peek() { return null; }
    Order serve() { return null; }
}

public class Main {
    static String show(Order o) {
        if (o == null) return "NONE";
        int total = 0;
        int[] copy = o.doses();
        for (int d : copy) total += d;
        Arrays.fill(copy, 7);
        return o.dept() + " " + o.patient() + " " + total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Pharmacy pharmacy = new Pharmacy();
        int[][] buffer = new int[9][];
        for (int k = 0; k <= 8; k++) buffer[k] = new int[k];
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("s")) {
                int patient = in.nextInt();
                Dept dept = Dept.valueOf(in.next());
                int[] doses = buffer[in.nextInt()];
                for (int i = 0; i < doses.length; i++) doses[i] = in.nextInt();
                out.append(pharmacy.submit(patient, dept, doses));
                Arrays.fill(doses, 1);
            } else {
                out.append(show(op.equals("peek") ? pharmacy.peek() : pharmacy.serve()));
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
