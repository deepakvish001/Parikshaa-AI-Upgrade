import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. 26 letters: an int[26] of counts works as a map.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read s and p; append how many windows of s of length |p| are jumbles of p, and
        // the first start (1-based), or "0 -1"
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
