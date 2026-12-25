import java.io.*;
import java.util.*;

public class Main {
    static class Sheet {
        long[] number = new long[676];
        int[][][] parts = new int[676][][];
        long[] memo = new long[676];
        boolean[] done = new boolean[676];

        long value(int i) {
            if (parts[i] == null) return number[i];
            if (!done[i]) {
                long total = 0;
                for (int[] part : parts[i]) total += part[1] * value(part[0]);
                memo[i] = total;
                done[i] = true;  // viz: eval
            }
            return memo[i];
        }

        static int spot(String name) {
            return (Integer.parseInt(name.substring(1)) - 1) * 26 + name.charAt(0) - 'A';
        }

        void setValue(String cell, long v) {
            int i = spot(cell);
            number[i] = v;
            parts[i] = null;
        }

        void setSum(String cell, String[] refs) {
            int[] count = new int[676];
            for (String ref : refs) {
                String[] ends = ref.split(":");
                int first = spot(ends[0]), last = spot(ends[ends.length - 1]);
                for (int row = first / 26; row <= last / 26; row++)
                    for (int col = first % 26; col <= last % 26; col++) count[row * 26 + col]++;
            }
            List<int[]> list = new ArrayList<>();
            for (int j = 0; j < 676; j++) {
                if (count[j] > 0) list.add(new int[] {j, count[j]});
            }
            parts[spot(cell)] = list.toArray(new int[0][]);  // viz: formula
        }

        long get(String cell) {
            Arrays.fill(done, false);
            long answer = value(spot(cell));
            return answer;  // viz: read
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Sheet sheet = new Sheet();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String command = in.next(), cell = in.next();
            if (command.equals("set")) {
                sheet.setValue(cell, in.nextLong());
            } else if (command.equals("sum")) {
                String[] refs = new String[in.nextInt()];
                for (int t = 0; t < refs.length; t++) refs[t] = in.next();
                sheet.setSum(cell, refs);
            } else {
                out.append(sheet.get(cell)).append('\n');
            }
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
