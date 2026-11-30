import java.io.*;

public class Main {
    // p_i < i, so when we reach node i its parent's depth is already known.
    // One loop, no recursion: the stack never grows, even on a chain of 10^5 nodes.
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int[] par = new int[n + 1];
        int[] depth = new int[n + 1];
        for (int i = 2; i <= n; i++) par[i] = readInt(in);
        depth[1] = 0;                              // viz: root
        for (int i = 2; i <= n; i++) {
            depth[i] = depth[par[i]] + 1;          // viz: step
        }
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            out.append(depth[i]).append(i == n ? '\n' : ' ');
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
