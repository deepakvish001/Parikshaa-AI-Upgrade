import java.io.*;
import java.util.*;

class Room {
    private static final Room[] rooms = new Room[201];
    private static int count = 0;
    private static int lastNumber = -1;
    private static Room last;
    private final int serial;
    private int knocks;

    private Room() {
        count++;
        serial = count;
    }

    static Room of(int number) {
        if (number < 1 || number > 200) return null;
        if (number != lastNumber) {
            lastNumber = number;
            last = new Room();
        }
        return last;
    }

    int knock() {
        knocks++;
        return knocks;
    }

    int serial() {
        return serial;
    }

    static int made() {
        return count;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        for (int i = 0; i < q; i++) {
            String cmd = in.next();
            if (cmd.equals("knock")) {
                Room r = Room.of(in.nextInt());
                if (r == null) System.out.println("no room");
                else {
                    int k = r.knock();
                    System.out.println(r.serial() + " " + k);
                }
            } else if (cmd.equals("same")) {
                Room a = Room.of(in.nextInt());
                Room b = Room.of(in.nextInt());
                System.out.println(a != null && a == b ? "yes" : "no");
            } else {
                System.out.println(Room.made());
            }
        }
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
