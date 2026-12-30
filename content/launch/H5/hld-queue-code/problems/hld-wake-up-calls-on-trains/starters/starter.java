import java.io.*;
import java.util.*;

class WakeCalls {
    WakeCalls() {
        // TODO: how will you find the earliest call, and forget a replaced one?
    }

    void book(int now, String seat, int at) {
    }

    boolean cancel(int now, String seat) {
        return false;
    }

    List<String> due(int now, int limit) {
        return List.of();
    }

    /** The method wait of the statement: the seconds to sleep, or null. */
    Integer waitTime(int now) {
        return null;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        WakeCalls calls = new WakeCalls();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("book")) {
                calls.book(now, w[2], Integer.parseInt(w[3]));
            } else if (w[0].equals("cancel")) {
                out.append(calls.cancel(now, w[2]) ? "cancelled\n" : "no booking\n");
            } else if (w[0].equals("due")) {
                List<String> seats = calls.due(now, Integer.parseInt(w[2]));
                out.append("call ").append(seats.isEmpty() ? "-" : String.join(" ", seats)).append("\n");
            } else {
                Integer seconds = calls.waitTime(now);
                out.append("sleep ").append(seconds == null ? "-" : seconds.toString()).append("\n");
            }
        }
        System.out.print(out);
    }
}
