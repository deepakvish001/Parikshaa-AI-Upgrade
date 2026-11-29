import java.io.*;
import java.util.*;

public class Main {
    // Wrong: capitalises only the letters right after a space. The first word has no space
    // before it, so its first letter stays small.
    static String capitaliseWords(String line) {
        char[] s = line.toCharArray();
        for (int i = 1; i < s.length; i++) {
            if (s[i - 1] == ' ') s[i] = Character.toUpperCase(s[i]);
        }
        return new String(s);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        System.out.println(capitaliseWords(line));
    }
}
