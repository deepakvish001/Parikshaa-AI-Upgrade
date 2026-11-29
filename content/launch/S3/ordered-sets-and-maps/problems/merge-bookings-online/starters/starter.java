import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. The total of booked seconds can pass 2^31: use long.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and the n bookings l r; after each booking append the number of busy
        // blocks and the total number of booked seconds
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
