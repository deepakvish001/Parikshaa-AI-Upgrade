import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Careful: what does Math.abs(Integer.MIN_VALUE) return?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n integers and append them by absolute value, the negative one first on a tie
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
