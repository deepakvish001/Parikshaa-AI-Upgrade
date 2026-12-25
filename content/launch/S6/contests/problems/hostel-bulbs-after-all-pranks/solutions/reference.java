import java.io.*;
import java.util.*;

public class Main {
    // parent[i] is the room that feeds room i, for i = 2..n. Room i is lights.charAt(i - 1).
    static String finalLights(int n, int[] parent, String lights, int[] pressed) {
        int[] flips = new int[n + 1];
        for (int x : pressed) flips[x] ^= 1;  // viz: press
        for (int room = 2; room <= n; room++) flips[room] ^= flips[parent[room]];  // viz: down
        char[] result = lights.toCharArray();
        for (int room = 1; room <= n; room++)
            if (flips[room] == 1) result[room - 1] = result[room - 1] == '1' ? '0' : '1';
        return new String(result);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int q = in.nextInt();
        int[] parent = new int[n + 1];
        for (int i = 2; i <= n; i++) parent[i] = in.nextInt();
        String lights = in.next();
        int[] pressed = new int[q];
        for (int j = 0; j < q; j++) pressed[j] = in.nextInt();
        System.out.println(finalLights(n, parent, lights, pressed));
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
