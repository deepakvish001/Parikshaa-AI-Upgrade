import java.io.*;
import java.util.*;

public class Main {
    // Wrong: reads the digits with Integer.parseInt, which only holds numbers up to 2147483647.
    // A longer reading such as 98765432101 throws NumberFormatException and the program crashes.
    static String cleanAndDouble(String s) {
        int value = Integer.parseInt(s);
        long doubled = (long) value * 2;
        return value + " " + doubled;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) out.append(cleanAndDouble(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
