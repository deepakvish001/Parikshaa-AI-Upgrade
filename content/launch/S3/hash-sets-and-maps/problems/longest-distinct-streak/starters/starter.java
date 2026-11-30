import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. HashMap.getOrDefault reads a key that may be missing.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n songs, find the longest stretch of consecutive songs with no repeat and
        // append its length and its first start (1-based)
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
