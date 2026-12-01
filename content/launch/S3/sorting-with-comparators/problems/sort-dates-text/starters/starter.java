import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Which part of DD-MM-YYYY should decide first?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n lines "DD-MM-YYYY code"; append them oldest first, equal dates in input order
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
