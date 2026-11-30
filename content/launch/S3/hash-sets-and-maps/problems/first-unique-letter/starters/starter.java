import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. Can you know "exactly once" before you have seen the whole name?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read q and the q names; append the position of the first letter that appears exactly once, or -1
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
