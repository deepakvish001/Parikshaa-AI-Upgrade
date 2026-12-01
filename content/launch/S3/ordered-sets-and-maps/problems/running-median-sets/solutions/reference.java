import java.io.*;
import java.util.*;

public class Main {
    // Java has no multiset. Each half is a TreeMap value -> number of copies, with its size kept
    // in a separate counter. lastKey() of low is the lower median; firstKey() of high is the
    // smallest value of the larger half.
    static TreeMap<Integer, Integer> low = new TreeMap<>(), high = new TreeMap<>();
    static int nlow = 0, nhigh = 0;

    static void put(TreeMap<Integer, Integer> half, int x) {
        half.merge(x, 1, Integer::sum);
    }

    static void takeOne(TreeMap<Integer, Integer> half, int x) {
        int c = half.get(x);
        if (c == 1) half.remove(x);
        else half.put(x, c - 1);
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
                    out.append("EMPTY\n");                                     // viz: empty
                } else {
                    int med = low.lastKey();
                    out.append(med).append('\n');                              // viz: median
                }
                continue;
            }
            int x = Integer.parseInt(st.nextToken());
            if (op.equals("add")) {
                if (nlow == 0 || x <= low.lastKey()) {
                    put(low, x);
                    nlow++;                                                    // viz: to-low
                } else {
                    put(high, x);
                    nhigh++;                                                   // viz: to-high
                }
            } else {
                // x is in the book; x <= max(low) means a copy of x is in low, else in high
                if (x <= low.lastKey()) {
                    takeOne(low, x);
                    nlow--;                                                    // viz: drop
                } else {
                    takeOne(high, x);
                    nhigh--;                                                   // viz: drop
                }
            }
            // 1 add or 1 remove changes a size by 1, so at most 1 value moves across
            if (nlow > nhigh + 1) {
                int y = low.lastKey();
                takeOne(low, y);
                put(high, y);
                nlow--;
                nhigh++;                                                       // viz: shift
            } else if (nhigh > nlow) {
                int y = high.firstKey();
                takeOne(high, y);
                put(low, y);
                nhigh--;
                nlow++;                                                        // viz: shift
            }
        }
        System.out.print(out);
    }
}
