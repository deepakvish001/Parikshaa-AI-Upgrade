import java.io.*;
import java.util.*;

class Limiter {
    Limiter(int low, int high, int target, int keep) {
        // TODO: the settings, and the state it starts in
    }

    long start() {
        return 1;
    }

    void done(long token, int took) {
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
