import java.io.*;
import java.util.*;

public class Main {
    static class FineBook {
        private int bits = 3, held = 0;
        private ArrayList<int[]>[] buckets = empty(8);

        @SuppressWarnings("unchecked")
        private static ArrayList<int[]>[] empty(int size) {
            ArrayList<int[]>[] made = new ArrayList[size];
            for (int i = 0; i < size; i++) made[i] = new ArrayList<>();
            return made;
        }

        private ArrayList<int[]> chain(int code) {
            return buckets[(code * -1640531535) >>> (32 - bits)];
        }

        private void grow() {
            ArrayList<int[]>[] old = buckets;
            bits++;
            buckets = empty(1 << bits);
            for (ArrayList<int[]> c : old)
                for (int[] p : c) chain(p[0]).add(p);
        }

        int put(int code, int fine) {
            ArrayList<int[]> c = chain(code);
            for (int[] p : c)
                if (p[0] == code) {
                    int old = p[1];
                    p[1] = fine;
                    return old;  // viz: change
                }
            c.add(new int[] {code, fine});  // viz: add
            held++;
            if (held * 4 > buckets.length * 3) grow();
            return -1;
        }

        int get(int code) {
            int found = -1;
            for (int[] p : chain(code))
                if (p[0] == code) found = p[1];
            return found;  // viz: look
        }

        int remove(int code) {
            ArrayList<int[]> c = chain(code);
            for (int i = 0; i < c.size(); i++)
                if (c.get(i)[0] == code) {
                    int old = c.get(i)[1];
                    c.set(i, c.get(c.size() - 1));
                    c.remove(c.size() - 1);
                    held--;
                    return old;  // viz: drop
                }
            return -1;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        FineBook book = new FineBook();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int code = in.nextInt();
            if (op.equals("put")) out.append(book.put(code, in.nextInt()));
            else if (op.equals("get")) out.append(book.get(code));
            else out.append(book.remove(code));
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
