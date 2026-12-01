import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. k reaches 10^18: read it as a long (not through a double).
    // In Java, -7 % 5 is -2; Math.floorMod(-7, 5) is 3.
    static void solve(BufferedReader in, StringBuilder out) throws IOException {
        // TODO: read n, q, the n numbers and the q commands; append 1 line per command 3
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(in, out);
        System.out.print(out);
    }
}
