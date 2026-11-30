import java.io.*;
import java.util.*;

public class Main {
    static int pos;

    // Wrong: the pay is an int. A deep line with heavy bags pays more than 2147483647,
    // the sum wraps around, and a wrong (often negative) number is printed.
    static int parseBag(String s, int depth) {
        pos++;
        int weight = 0;
        while (Character.isDigit(s.charAt(pos))) {
            weight = weight * 10 + (s.charAt(pos) - '0');
            pos++;
        }
        int pay = weight * depth;
        while (s.charAt(pos) == '(') pay += parseBag(s, depth + 1);
        pos++;
        return pay;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            String s = br.readLine().trim();
            pos = 0;
            out.append(parseBag(s, 1)).append('\n');
        }
        System.out.print(out);
    }
}
