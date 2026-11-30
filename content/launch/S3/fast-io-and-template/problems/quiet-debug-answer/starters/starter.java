import java.io.*;
import java.util.*;

public class Main {
    // Debug goes to System.err; the answer goes to out, printed once at the end.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n and the n entries; append the n balances, then "best day"
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
