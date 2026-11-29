import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. a and b reach 10^18: pick a type that holds them, and stay with whole numbers.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read t, then t pairs a b, and append one answer per line to out
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
