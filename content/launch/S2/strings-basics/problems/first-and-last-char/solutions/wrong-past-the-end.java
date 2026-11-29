import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the last character is at index length() - 1. charAt(length()) is past the end,
    // so Java throws StringIndexOutOfBoundsException.
    static char lastChar(String s) {
        return s.charAt(s.length());
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String s = br.readLine().trim();
            out.append(s.charAt(0)).append(' ').append(lastChar(s)).append(' ').append(s.length()).append('\n');
        }
        System.out.print(out);
    }
}
