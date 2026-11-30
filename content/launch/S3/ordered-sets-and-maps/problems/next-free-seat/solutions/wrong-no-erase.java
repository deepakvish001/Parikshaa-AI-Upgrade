import java.io.*;
import java.util.*;

public class Main {
    // Bug: finds ceiling(s) but never removes the seat, so the next person who asks for the
    // same area gets the same seat again. In the first sample both requests for seat 2 get 2.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        in.nextToken();
        int q = (int) in.nval;
        TreeSet<Integer> freeSeats = new TreeSet<>();
        for (int x = 1; x <= n; x++) freeSeats.add(x);
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < q; j++) {
            in.nextToken();
            Integer seat = freeSeats.ceiling((int) in.nval);
            out.append(seat == null ? "NONE" : seat.toString()).append('\n');
        }
        System.out.print(out);
    }
}
