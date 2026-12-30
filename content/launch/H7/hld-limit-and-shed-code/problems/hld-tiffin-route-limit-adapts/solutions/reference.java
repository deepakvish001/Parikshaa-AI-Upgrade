import java.io.*;
import java.util.*;

class Limiter {
    private final int low, high, target, keep;
    private int limit, open = 0, good = 0;
    private long round = 1; // a cut starts the next round; a call's token is the round it started in

    Limiter(int low, int high, int target, int keep) {
        this.low = low;
        this.high = high;
        this.target = target;
        this.keep = keep;
        limit = low;
    }

    long start() {
        if (open >= limit) return 0;
        open++;
        return round;
    }

    void done(long token, int took) {
        boolean busy = 2 * open >= limit;
        open--;
        if (token != round) return;
        if (took > target) {
            limit = Math.max(low, limit * keep / 100);
            good = 0;
            round++;
        } else if (busy && ++good == limit) {
            limit = Math.min(high, limit + 1);
            good = 0;
        }
    }
}

// ---- The program around your class. ----
public class Main {
    private record Call(long token, int at) {}

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Limiter limiter = new Limiter(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), Integer.parseInt(s[3]));
        Map<String, Call> calls = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("ask")) {
                long token = limiter.start();
                if (token != 0) calls.put(w[2], new Call(token, now));
                out.append(w[2]).append(token != 0 ? " sent\n" : " refused\n");
            } else if (calls.containsKey(w[2])) {
                Call call = calls.remove(w[2]);
                limiter.done(call.token(), now - call.at());
            }
        }
        System.out.print(out);
    }
}
