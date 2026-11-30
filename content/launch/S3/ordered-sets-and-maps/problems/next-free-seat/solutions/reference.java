import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        // TreeSet<Integer> freeSeats holds the seats nobody has yet. ceiling(s) is the smallest
        // free seat >= s, or null; remove marks it taken. Both are O(log n).
        TreeSet<Integer> freeSeats = new TreeSet<>();
        for (int x = 1; x <= n; x++) freeSeats.add(x);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            int s = (int) in.nval;
            Integer seat = freeSeats.ceiling(s);
            if (seat == null) {
                out.append("NONE\n");                                          // viz: none
            } else {
                freeSeats.remove(seat);
                out.append(seat.intValue()).append('\n');                      // viz: give
            }
        }
        System.out.print(out);
    }
}
