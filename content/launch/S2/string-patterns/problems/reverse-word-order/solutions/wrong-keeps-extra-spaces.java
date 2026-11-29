import java.io.*;
import java.util.*;

public class Main {
    // Wrong: split(" ") makes an empty piece for every extra space, and joining the pieces back
    // with " " keeps those spaces, so "a  b" becomes "b  a" with two spaces in the middle.
    static String reverseWords(String line) {
        String[] parts = line.split(" ");
        StringBuilder r = new StringBuilder();
        for (int k = parts.length - 1; k >= 0; k--) {
            r.append(parts[k]);
            if (k > 0) r.append(' ');
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        System.out.println(reverseWords(line));
    }
}
