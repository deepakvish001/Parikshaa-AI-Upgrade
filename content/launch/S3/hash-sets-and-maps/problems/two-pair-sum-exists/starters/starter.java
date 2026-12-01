import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. A sum of 2 entries can pass 2^31: use long.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n entries; append YES and i j k l (i < j, k < l, 4 different indices, equal
        // sums) if such pairs exist, else NO
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
