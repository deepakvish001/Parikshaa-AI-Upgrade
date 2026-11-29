import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Java has no multiset: a TreeMap<Integer, Integer> from bid
    // to its number of copies keeps the bids sorted.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read q and the operations; for every extremes append "min max" or EMPTY to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
