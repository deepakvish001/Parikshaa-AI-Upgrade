import java.io.*;
import java.util.*;

public class Main {
    static class Cloakroom {
        // your fields here

        Cloakroom(int capacity) {
        }

        String put(int t, int token, int bag, int d) {
            // TODO: your code here
            return "OK";
        }

        String get(int t, int token) {
            // TODO: your code here
            return "NONE";
        }

        String take(int t, int token) {
            // TODO: your code here
            return "NONE";
        }

        int count(int t) {
            // TODO: your code here
            return 0;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int size = in.nextInt();
        int q = in.nextInt();
        Cloakroom room = new Cloakroom(size);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            int t = in.nextInt();
            if (op.equals("COUNT")) {
                out.append(room.count(t)).append('\n');
                continue;
            }
            int token = in.nextInt();
            if (op.equals("PUT")) {
                int bag = in.nextInt();
                int d = in.nextInt();
                out.append(room.put(t, token, bag, d)).append('\n');
            } else if (op.equals("GET")) {
                out.append(room.get(t, token)).append('\n');
            } else {
                out.append(room.take(t, token)).append('\n');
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
