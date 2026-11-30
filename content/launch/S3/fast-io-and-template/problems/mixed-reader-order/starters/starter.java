import java.io.*;
import java.util.*;

public class Main {
    // br.readLine() gives a whole line; new StringTokenizer(line) splits a line of numbers.
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n, the line of points, then the name line; append the name, then "total best"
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
