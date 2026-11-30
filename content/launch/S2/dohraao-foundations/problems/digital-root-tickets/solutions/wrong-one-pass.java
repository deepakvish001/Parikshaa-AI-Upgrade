import java.io.*;
import java.util.*;

public class Main {
    // Wrong: adds the digits only once, so a ticket whose digit sum has two or more digits prints that sum, not one digit.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String s = br.readLine().trim();
            long total = 0;
            for (int i = 0; i < s.length(); i++) total += s.charAt(i) - '0';
            out.append(total).append('\n');
        }
        System.out.print(out);
    }
}
