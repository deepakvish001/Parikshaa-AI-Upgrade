import java.io.*;
import java.util.*;

class WaterTank {
    private final int capacity;
    private int level = 0;

    WaterTank(int capacity) { this.capacity = capacity; }

    int fill(int litres) {
        int moved = Math.min(litres, space());
        level += moved;
        return moved;
    }

    int drain(int litres) {
        int moved = Math.min(litres, level);
        level -= moved;
        return moved;
    }

    int level() { return level; }

    int space() { return capacity - level; }
}

// ---- The program around your classes. ----
public class Main {
    static int pour(WaterTank source, WaterTank target, int litres) {
        int taken = source.drain(litres);
        int moved = target.fill(taken);
        source.fill(taken - moved);
        return moved;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, WaterTank> tanks = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            if (command.equals("tank")) {
                tanks.put(name, new WaterTank(in.nextInt()));
                continue;
            }
            WaterTank tank = tanks.get(name);
            int answer = switch (command) {
                case "fill" -> tank.fill(in.nextInt());
                case "drain" -> tank.drain(in.nextInt());
                case "pour" -> pour(tank, tanks.get(in.next()), in.nextInt());
                case "level" -> tank.level();
                default -> tank.space();
            };
            out.append(answer).append('\n');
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
