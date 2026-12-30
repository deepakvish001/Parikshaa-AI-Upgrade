import java.io.*;
import java.util.*;

/** One line for the billing office. */
record Line(int minute, String ad, int count) {}

class Clicks {
    Clicks(int wait, int keep) {
        // TODO: what is true now, and what the office was told
    }

    boolean click(int now, String id, String phone, String ad, int at) {
        return true;
    }

    void fraud(String phone, int start, int end) {
    }

    int live(String ad, int minute) {
        return 0;
    }

    List<Line> close(int now) {
        return new ArrayList<>();
    }

    int bill(String ad, int first, int last) {
        return 0;
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Clicks clicks = new Clicks(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "click" -> out.append(clicks.click(num(w[1]), w[2], w[3], w[4], num(w[5])) ? "counted\n" : "skipped\n");
                case "fraud" -> clicks.fraud(w[1], num(w[2]), num(w[3]));
                case "live" -> out.append(clicks.live(w[1], num(w[2]))).append("\n");
                case "close" -> {
                    List<Line> lines = clicks.close(num(w[1]));
                    out.append(lines.isEmpty() ? "sent nothing" : "sent");
                    for (Line line : lines) out.append(" " + line.minute() + "/" + line.ad() + "=" + line.count());
                    out.append("\n");
                }
                default -> out.append(clicks.bill(w[1], num(w[2]), num(w[3]))).append("\n");
            }
        }
        System.out.print(out);
    }
}
