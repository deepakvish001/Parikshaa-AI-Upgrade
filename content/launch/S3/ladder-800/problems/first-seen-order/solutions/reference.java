import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = readInt(in);
            // HashMap for the counts, ArrayList for the order of first cans.
            HashMap<Integer, Integer> cnt = new HashMap<>(2 * n);
            ArrayList<Integer> order = new ArrayList<>();
            for (int i = 0; i < n; i++) {
                int x = readInt(in);
                Integer c = cnt.get(x);
                if (c != null) {
                    cnt.put(x, c + 1);                                         // viz: again
                } else {
                    cnt.put(x, 1);
                    order.add(x);                                              // viz: new
                }
            }
            out.append(order.size()).append('\n');
            for (int j = 0; j < order.size(); j++) out.append(j > 0 ? " " : "").append(order.get(j));
            out.append('\n');
            for (int j = 0; j < order.size(); j++) out.append(j > 0 ? " " : "").append(cnt.get(order.get(j)));
            out.append('\n');                                                  // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static int readInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return r;
    }
}
