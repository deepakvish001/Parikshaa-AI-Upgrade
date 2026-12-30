import java.io.*;
import java.util.*;

class Router {
    Router(int n, int quiet) {
        // TODO: what do you remember about shops and replicas?
    }

    void wrote(String shop, int number) {
    }

    void report(int now, int replica, int number) {
    }

    int read(int now, String shop) {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Router router = new Router(Integer.parseInt(s[0]), Integer.parseInt(s[1]));
        int writes = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("write")) {
                router.wrote(w[2], ++writes);
            } else if (w[0].equals("report")) {
                router.report(now, Integer.parseInt(w[2]), Integer.parseInt(w[3]));
            } else {
                int server = router.read(now, w[2]);
                out.append(w[2]).append(server != 0 ? " replica " + server : " primary").append("\n");
            }
        }
        System.out.print(out);
    }
}
