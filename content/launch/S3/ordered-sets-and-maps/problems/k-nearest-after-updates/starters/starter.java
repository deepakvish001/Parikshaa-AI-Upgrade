import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A distance can pass 2^31: use long.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read q and the q lines; for every near x k append the k numbers nearest to x
        // (ties: smaller first), or NONE
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
