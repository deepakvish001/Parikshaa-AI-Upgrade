import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. ArrayDeque has no get(i), ArrayList is slow at the front: what then?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read q operations (pf x, pb x, get i, of, ob) and append the item for every get
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
