import java.io.*;
import java.util.*;

public class Main {
    // Wrong: || instead of &&. Every character is >= '0' or <= '9', so letters are added too ('K' - '0' = 27).
    static int digitSum(String s) {
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c >= '0' || c <= '9') total += c - '0';
        }
        return total;
    }

    static int letterCount(String s) {
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if ((c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z')) count++;
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        System.out.println(digitSum(s) + " " + letterCount(s));
    }
}
