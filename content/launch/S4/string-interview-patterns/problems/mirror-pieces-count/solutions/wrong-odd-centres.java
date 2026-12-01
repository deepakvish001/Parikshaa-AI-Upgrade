import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[] s = br.readLine().trim().toCharArray();
        long total = 0;
        // Bug: grows only from the n letters, never from the n - 1 gaps, so every even-length piece is missed.
        for (int i = 0; i < n; i++) {
            int k = 0;
            while (i - k >= 0 && i + k < n && s[i - k] == s[i + k]) k++;
            total += k;
        }
        System.out.println(total);
    }
}
