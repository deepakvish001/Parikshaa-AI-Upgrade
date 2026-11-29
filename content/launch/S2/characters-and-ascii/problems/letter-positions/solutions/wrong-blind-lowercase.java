import java.io.*;
import java.util.*;

public class Main {
    // Wrong: "makes every letter small" with c + 32 without checking the group first,
    // so a letter that was already small moves out of 'a'..'z' ('i' + 32 = 137, position 41).
    static int positionOf(char c) {
        char small = (char) (c + 32);
        return small - 'a' + 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            if (i > 0) out.append(' ');
            out.append(positionOf(s.charAt(i)));
        }
        System.out.println(out);
    }
}
