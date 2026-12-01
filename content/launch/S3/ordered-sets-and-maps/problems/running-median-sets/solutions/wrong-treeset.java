import java.io.*;
import java.util.*;

public class Main {
    // WRONG: each half is a TreeSet<Integer>, as if it were a multiset. A TreeSet keeps 1 copy
    // of each value, so a 2nd add of the same value is lost while nlow or nhigh still counts it.
    static TreeSet<Integer> low = new TreeSet<>(), high = new TreeSet<>();
    static int nlow = 0, nhigh = 0;

    static void put(TreeSet<Integer> half, int x) {
        half.add(x);
    }

    static void takeOne(TreeSet<Integer> half, int x) {
        half.remove(x);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String op = st.nextToken();
            if (op.equals("median")) {
                if (nlow == 0) {
                    out.append("EMPTY\n");
                } else {
                    int med = low.last();
                    out.append(med).append('\n');
                }
                continue;
            }
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) {
                if (nlow == 0 || x <= low.last()) {
                    put(low, x);
                    nlow++;
                } else {
                    put(high, x);
                    nhigh++;
                }
            } else {
                // x is in the book; x <= max(low) means a copy of x is in low, else in high
                if (x <= low.last()) {
                    takeOne(low, x);
                    nlow--;
                } else {
                    takeOne(high, x);
                    nhigh--;
                }
            }
            // 1 add or 1 remove changes a size by 1, so at most 1 value moves across
            if (nlow > nhigh + 1) {
                int y = low.last();
                takeOne(low, y);
                put(high, y);
                nlow--;
                nhigh++;
            } else if (nhigh > nlow) {
                int y = high.first();
                takeOne(high, y);
                put(low, y);
                nhigh--;
                nlow++;
            }
        }
        System.out.print(out);
    }
}
