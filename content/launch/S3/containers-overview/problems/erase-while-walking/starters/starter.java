import java.io.*;
import java.util.*;

public class Main {
    // Read the input, solve, print. How do you remove items from an ArrayList while you walk it?
    static void solve(BufferedReader br, StringBuilder out) throws IOException {
        // TODO: read n, d and the n numbers; remove every multiple of d, append the count and the list,
        // then double every even number in place and append the list again
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringBuilder out = new StringBuilder();
        solve(br, out);
        System.out.print(out);
    }
}
