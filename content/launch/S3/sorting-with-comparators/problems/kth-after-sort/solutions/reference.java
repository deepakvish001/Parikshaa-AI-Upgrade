import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), q = nextInt(in);
        int[] prices = new int[n];
        for (int i = 0; i < n; i++) prices[i] = nextInt(in);
        // An int[] is sorted from small to big by the library; a primitive array takes no
        // comparator, and small to big is exactly "cheap first".
        Arrays.sort(prices);   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int k = nextInt(in);
            out.append(prices[k - 1]).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
