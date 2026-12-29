import java.io.*;
import java.util.*;

class DeliveryDesk {
    boolean openCity(String name, int base, int perKm, int maxKm, int freeFrom) {
        return false; // TODO
    }

    int fee(String city, int total, int km) {
        if (total >= 99) {
            if (city.equals("pune")) {
                if (km <= 12) {
                    if (total >= 500) {
                        return 0;
                    } else {
                        return 20 + 5 * km;
                    }
                } else {
                    return -1;
                }
            } else {
                if (city.equals("nashik")) {
                    if (km <= 8) {
                        if (total >= 400) {
                            return 0;
                        } else {
                            return 15 + 4 * km;
                        }
                    } else {
                        return -1;
                    }
                } else {
                    return -1;
                }
            }
        } else {
            return -1;
        }
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        DeliveryDesk first = new DeliveryDesk(), second = new DeliveryDesk();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next();
            DeliveryDesk desk = in.nextInt() == 1 ? first : second;
            String city = in.next();
            int a = in.nextInt(), b = in.nextInt();
            if (command.equals("open")) out.append(desk.openCity(city, a, b, in.nextInt(), in.nextInt()) ? "opened" : "refused");
            else out.append(desk.fee(city, a, b));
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
