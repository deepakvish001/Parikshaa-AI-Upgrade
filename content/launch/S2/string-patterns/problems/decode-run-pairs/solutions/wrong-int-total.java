import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the running total of letters in an int. Once the total passes 2147483647 it
    // wraps around to a negative number, k <= total is never true again, and the answer is lost.
    static char kthChar(String s, long k) {
        int total = 0;
        int i = 0, n = s.length();
        while (i < n) {
            char ch = s.charAt(i);
            int j = i + 1, num = 0;
            while (j < n && Character.isDigit(s.charAt(j))) num = num * 10 + (s.charAt(j++) - '0');
            total += num;
            if (k <= total) return ch;
            i = j;
        }
        return '?';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String s = st.nextToken();
            long k = Long.parseLong(st.nextToken());
            out.append(kthChar(s, k)).append('\n');
        }
        System.out.print(out);
    }
}
