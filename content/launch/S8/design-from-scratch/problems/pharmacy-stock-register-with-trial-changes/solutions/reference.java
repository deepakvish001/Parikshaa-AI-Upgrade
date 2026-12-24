import java.io.*;
import java.util.*;

public class Main {
    static class StockRegister {
        private final int[] qty = new int[100001];
        private int held = 0;
        private final ArrayList<int[]> log = new ArrayList<>();
        private final ArrayList<Integer> marks = new ArrayList<>();

        StockRegister() {
            Arrays.fill(qty, -1);
        }

        private void write(int med, int value) {
            held += (value >= 0 ? 1 : 0) - (qty[med] >= 0 ? 1 : 0);
            qty[med] = value;
        }

        void set(int med, int amount) {
            if (!marks.isEmpty()) log.add(new int[] {med, qty[med]});
            write(med, amount);  // viz: edit
        }

        void remove(int med) {
            if (!marks.isEmpty()) log.add(new int[] {med, qty[med]});
            write(med, -1);  // viz: strike
        }

        int get(int med) {
            return qty[med];  // viz: ask
        }

        int stocked() {
            return held;
        }

        void begin() {
            marks.add(log.size());  // viz: open
        }

        int rollback() {
            if (marks.isEmpty()) return 0;
            int mark = marks.remove(marks.size() - 1);
            while (log.size() > mark) {
                int[] note = log.remove(log.size() - 1);
                write(note[0], note[1]);  // viz: undo
            }
            return 1;
        }

        int commit() {
            if (marks.isEmpty()) return 0;
            marks.remove(marks.size() - 1);
            if (marks.isEmpty()) log.clear();
            return 1;  // viz: keep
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
