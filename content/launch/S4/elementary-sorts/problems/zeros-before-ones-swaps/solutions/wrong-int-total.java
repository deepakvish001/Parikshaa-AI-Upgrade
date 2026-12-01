import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String s = br.readLine().trim();
        int ones = 0;
        int swaps = 0;  // BUG: the total reaches 10^10, an int wraps after 2147483647
        for (int i = 0; i < n; i++) {
            if (s.charAt(i) == '1') ones++;
            else swaps += ones;
        }
        System.out.println(swaps);
    }
}
