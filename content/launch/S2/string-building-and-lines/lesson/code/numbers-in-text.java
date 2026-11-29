import java.io.*;
import java.util.*;

public class Main {
    static boolean allDigits(String w) {
        for (char c : w.toCharArray())
            if (c < '0' || c > '9') return false;
        return !w.isEmpty();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long total = 0;
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            if (allDigits(w)) total += Long.parseLong(w);    // text to number
        }
        String t = String.valueOf(total);                   // number to text
        System.out.println("total " + t + " has " + t.length() + " digits");
    }
}
