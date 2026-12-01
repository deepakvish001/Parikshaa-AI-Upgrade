import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = nextInt(in);
        StringBuilder out = new StringBuilder();
        byte[] s = new byte[500001];
        for (int t = 0; t < q; t++) {
            int m = nextWord(in, s);
            // 26 letters: an array is a hash map whose hash is ch - 'a', with no collisions.
            int[] cnt = new int[26];
            for (int i = 0; i < m; i++) cnt[s[i] - 'a']++;
            int ans = -1;   // viz: count
            for (int i = 0; i < m; i++) {
                if (cnt[s[i] - 'a'] == 1) {
                    ans = i + 1;   // viz: found
                    break;
                }
            }
            out.append(ans).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    static int nextWord(DataInputStream in, byte[] s) throws IOException {
        int b = in.read();
        while (b < 'a' || b > 'z') b = in.read();
        int m = 0;
        while (b >= 'a' && b <= 'z') {
            s[m++] = (byte) b;
            b = in.read();
        }
        return m;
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
