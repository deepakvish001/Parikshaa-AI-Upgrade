import java.io.*;
import java.util.*;

// Mistake: checks the balance before reading each day instead of after it. So it tests the
// lengths 0..n-1: the empty prefix (length 0) is counted and the full length n is never tested.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = br.readLine().trim();
        int bal = 0, count = 0;
        for (int i = 0; i < n; i++) {
            if (bal == 0) count++;
            char ch = s.charAt(i);
            if (ch == 'P') bal++;
            else if (ch == 'A') bal--;
        }
        System.out.println(count);
    }
}
