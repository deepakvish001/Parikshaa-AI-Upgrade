import java.io.*;
import java.util.*;

public class Main {
    // Wrong: writes the run length as one character (char) ('0' + len). That works for 1 to 9, but a
    // run of 12 gives the character '<' instead of the two digits "12".
    static String compress(String s) {
        int n = s.length();
        StringBuilder r = new StringBuilder();
        int i = 0;
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;
            r.append(s.charAt(i));
            r.append((char) ('0' + (j - i)));
            i = j;
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            out.append(compress(br.readLine().trim())).append('\n');
        }
        System.out.print(out);
    }
}
