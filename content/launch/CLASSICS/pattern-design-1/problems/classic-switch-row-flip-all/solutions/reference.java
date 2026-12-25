import java.io.*;
import java.util.*;

public class Main {
    static int[] lights;
    static int flipped, total;

    // A row of n lights, all off.
    static void setupRow(int n) {
        lights = new int[n];
        flipped = total = 0;
    }

    // Switch light i (from 1) on.
    static void turnOn(int i) {
        if (lights[i - 1] == flipped) {
            lights[i - 1] = 1 - flipped;
            total++;  // viz: on
        }
    }

    // Switch light i (from 1) off.
    static void turnOff(int i) {
        if (lights[i - 1] != flipped) {
            lights[i - 1] = flipped;
            total--;  // viz: off
        }
    }

    // Every light changes its state.
    static void flip() {
        flipped = 1 - flipped;
        total = lights.length - total;  // viz: flip
    }

    // 1 if every light is on, else 0.
    static int allOn() {
        return total == lights.length ? 1 : 0;
    }

    // 1 if some light is on, else 0.
    static int anyOn() {
        return total > 0 ? 1 : 0;
    }

    // The number of lights that are on.
    static int howMany() {
        return total;  // viz: ask
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        setupRow(n);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("on")) turnOn(in.nextInt());
            else if (op.equals("off")) turnOff(in.nextInt());
            else if (op.equals("flip")) flip();
            else if (op.equals("all")) out.append(allOn()).append('\n');
            else if (op.equals("any")) out.append(anyOn()).append('\n');
            else out.append(howMany()).append('\n');
        }
        System.out.print(out);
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
