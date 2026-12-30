import java.io.*;
import java.util.*;

class Stock {
    Stock(int total, int k, int keep, int pace) {
        // TODO: the buckets, the holds, and who has paid
    }

    String hold(int now, int buyer) {
        return "held";
    }

    String pay(int now, int buyer) {
        return "no hold";
    }

    String cancel(int now, int buyer) {
        return "no hold";
    }

    int[] free(int now) {
        return new int[0];
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Stock stock = new Stock(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), Integer.parseInt(s[3]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int now = Integer.parseInt(w[1]);
            if (w[0].equals("free")) {
                out.append("free");
                for (int lamps : stock.free(now)) out.append(" ").append(lamps);
                out.append("\n");
                continue;
            }
            int buyer = Integer.parseInt(w[2]);
            String answer = switch (w[0]) {
                case "hold" -> stock.hold(now, buyer);
                case "pay" -> stock.pay(now, buyer);
                default -> stock.cancel(now, buyer);
            };
            out.append(buyer + " " + answer + "\n");
        }
        System.out.print(out);
    }
}
