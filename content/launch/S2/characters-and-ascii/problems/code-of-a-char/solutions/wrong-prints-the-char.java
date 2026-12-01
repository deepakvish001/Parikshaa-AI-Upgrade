import java.io.*;
import java.util.*;

public class Main {
    static int alphabetPosition(char c) {
        if (c >= 'a' && c <= 'z') return c - 'a' + 1;
        if (c >= 'A' && c <= 'Z') return c - 'A' + 1;
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            char c = br.readLine().charAt(0);
            int pos = alphabetPosition(c);
            // Wrong: append(char) adds the character itself, not its code. It needs (int) c.
            out.append(c).append(' ');
            if (pos > 0) out.append(pos);
            else out.append('-');
            out.append('\n');
        }
        System.out.print(out);
    }
}
