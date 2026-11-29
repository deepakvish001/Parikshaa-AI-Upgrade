import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Accepted bookings never overlap: which of them can clash
    // with a new request?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and the n requests; append ACCEPT or REJECT for each, in order
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
