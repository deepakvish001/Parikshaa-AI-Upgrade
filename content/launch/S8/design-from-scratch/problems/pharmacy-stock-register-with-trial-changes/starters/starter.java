import java.io.*;
import java.util.*;

public class Main {
    static class StockRegister {

        void set(int med, int amount) {
        }

        void remove(int med) {
        }

        int get(int med) {
            return -1;
        }

        int stocked() {
            return 0;
        }

        void begin() {
        }

        int rollback() {
            return 0;
        }

        int commit() {
            return 0;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        StockRegister reg = new StockRegister();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("set")) {
                int med = in.nextInt();
                reg.set(med, in.nextInt());
            } else if (op.equals("remove")) reg.remove(in.nextInt());
            else if (op.equals("get")) out.append(reg.get(in.nextInt())).append('\n');
            else if (op.equals("stocked")) out.append(reg.stocked()).append('\n');
            else if (op.equals("begin")) reg.begin();
            else if (op.equals("rollback")) out.append(reg.rollback()).append('\n');
            else out.append(reg.commit()).append('\n');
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
