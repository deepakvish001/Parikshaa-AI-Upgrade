import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Read each amount as text and turn it into paise (long)
    // yourself: Double.parseDouble("0.29") * 100 is not 29.
    static void solve(BufferedReader in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n amounts and the q questions; append 1 answer per question
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
