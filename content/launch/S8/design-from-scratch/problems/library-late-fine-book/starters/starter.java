import java.io.*;
import java.util.*;

public class Main {
    static class FineBook {

        int put(int code, int fine) {
            return -1;
        }

        int get(int code) {
            return -1;
        }

        int remove(int code) {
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
