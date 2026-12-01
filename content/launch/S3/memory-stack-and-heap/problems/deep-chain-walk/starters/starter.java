import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A chain can be 10^5 nodes deep: avoid deep recursion.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and the parents of nodes 2..n, print the depth of every node, appending to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
