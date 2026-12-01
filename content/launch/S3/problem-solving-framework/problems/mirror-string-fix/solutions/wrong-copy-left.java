import java.io.*;
import java.util.*;

public class Main {
    // Bug: always copies the left letter onto the right. The count is right, but when the right
    // letter is the smaller one the result is not the smallest: sample 2 prints kxyyxk, not bayyab.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        char[] t = br.readLine().trim().toCharArray();
        int changes = 0;
        for (int i = 0; i < n / 2; i++) {
            int j = n - 1 - i;
            if (t[i] != t[j]) {
                t[j] = t[i];
                changes++;
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(changes).append('\n').append(t).append('\n');
        System.out.print(out);
    }
}
