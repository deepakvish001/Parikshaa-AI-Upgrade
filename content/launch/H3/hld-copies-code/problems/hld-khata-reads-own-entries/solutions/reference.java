import java.io.*;
import java.util.*;

class Router {
    private static class Replica {
        int holds = 0; // the largest number reported
        int heard = -1; // the time of the last message, -1 for never
        int given = 0; // reads sent to it
    }

    private final Replica[] replicas;
    private final int quiet;
    private final Map<String, Integer> last = new HashMap<>(); // shop -> number of its last entry

    Router(int n, int quiet) {
        this.quiet = quiet;
        replicas = new Replica[n];
        Arrays.setAll(replicas, i -> new Replica());
    }

    void wrote(String shop, int number) {
        last.put(shop, number);
    }

    void report(int now, int replica, int number) {
        Replica r = replicas[replica - 1];
        r.holds = Math.max(r.holds, number);
        r.heard = now;
    }

    int read(int now, String shop) {
        int need = last.getOrDefault(shop, 0);
        int best = -1;
        for (int i = 0; i < replicas.length; i++) {
            Replica r = replicas[i];
            boolean fit = r.holds >= need && r.heard >= 0 && now - r.heard <= quiet;
            if (fit && (best < 0 || r.given < replicas[best].given)) best = i;
        }
        if (best < 0) return 0;
        replicas[best].given++;
        return best + 1;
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
