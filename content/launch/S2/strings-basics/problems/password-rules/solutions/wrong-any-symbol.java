import java.io.*;
import java.util.*;

public class Main {
    // Wrong: treats every character that is not a letter or a digit as special,
    // so - _ and . also count, and a password like Raju_123.go is called STRONG.
    static String checkPassword(String p) {
        boolean up = false, low = false, dig = false, sp = false;
        for (char ch : p.toCharArray()) {
            if (ch >= 'A' && ch <= 'Z') up = true;
            else if (ch >= 'a' && ch <= 'z') low = true;
            else if (ch >= '0' && ch <= '9') dig = true;
            else sp = true;
        }
        if (p.length() < 8) return "SHORT";
        if (!up) return "NO_UPPER";
        if (!low) return "NO_LOWER";
        if (!dig) return "NO_DIGIT";
        if (!sp) return "NO_SPECIAL";
        return "STRONG";
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(checkPassword(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
