import java.io.*;
import java.util.*;

public class Main {
    // TODO: your state here

    // A row of n lights, all off.
    static void setupRow(int n) {
        // TODO: your code here
    }

    // Switch light i (from 1) on.
    static void turnOn(int i) {
        // TODO: your code here
    }

    // Switch light i (from 1) off.
    static void turnOff(int i) {
        // TODO: your code here
    }

    // Every light changes its state.
    static void flip() {
        // TODO: your code here
    }

    // 1 if every light is on, else 0.
    static int allOn() {
        // TODO: your code here
        return 0;
    }

    // 1 if some light is on, else 0.
    static int anyOn() {
        // TODO: your code here
        return 0;
    }

    // The number of lights that are on.
    static int howMany() {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
