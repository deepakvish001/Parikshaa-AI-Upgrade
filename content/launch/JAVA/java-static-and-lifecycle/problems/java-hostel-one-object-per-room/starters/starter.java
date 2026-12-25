import java.io.*;
import java.util.*;

// Write the class Room here: private constructor, static Room of(int number), int knock(), int serial(), static int made().
class Room {
    static Room of(int number) { return null; }
    int knock() { return 0; }
    int serial() { return 0; }
    static int made() { return 0; }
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
