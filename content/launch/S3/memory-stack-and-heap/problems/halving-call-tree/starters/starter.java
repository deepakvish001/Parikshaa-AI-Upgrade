import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. n and the call count pass 2^31: pick 64-bit types.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read t values of n, print the number of calls and the deepest stack for each, appending to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
