import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A comparator lambda with Long.compare decides the order.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n teams (name, w, g) and append the names by win ratio (high first), then
        // games (more first), then name
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
