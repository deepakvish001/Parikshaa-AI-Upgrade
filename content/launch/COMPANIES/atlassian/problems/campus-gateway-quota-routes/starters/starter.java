import java.io.*;
import java.util.*;

public class Main {

    static class Router {

        Router(long w) {
            ;
        }


        String add(String pattern, String service, long limit) {
            // TODO: your code here
            return "ADDED";
        }

        String remove(String pattern) {
            // TODO: your code here
            return "ERR not_found";
        }

        String call(long t, String path) {
            // TODO: your code here
            return "ERR no_route";
        }

    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        long w = in.nextLong();
        int q = in.nextInt();
        Router router = new Router(w);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String command = in.next();
            if (command.equals("ADD")) {
                String pattern = in.next();
                String service = in.next();
                out.append(router.add(pattern, service, in.nextLong()));
            } else if (command.equals("DEL")) {
                out.append(router.remove(in.next()));
            } else {
                long t = in.nextLong();
                out.append(router.call(t, in.next()));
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
