import java.io.*;
import java.util.*;

public class Main {
    // Append to out; it is printed once through a PrintWriter. Which type holds a product of 2 values?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n, m, the n sizes and the m prices; append n lines of m products
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        pw.print(out);
        pw.flush();
    }
}
