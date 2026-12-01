import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        StringBuilder res = new StringBuilder();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            // Wrong: 'a' + (...) is an int, so append(int) adds digits like 98 instead of the letter 'b'.
            res.append('a' + (c - 'a' + 1) % 26);
        }
        System.out.println(res);
    }
}
