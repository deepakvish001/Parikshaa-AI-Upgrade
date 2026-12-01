import java.io.*;
import java.util.*;

public class Main {
    // Wrong: sets the answer again for every character, so only the last character decides.
    static String kindOf(String w) {
        String kind = "";
        for (int i = 0; i < w.length(); i++) {
            char c = w.charAt(i);
            if (c >= '0' && c <= '9') kind = "DIGITS";
            else kind = "LETTERS";
        }
        return kind;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(kindOf(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
