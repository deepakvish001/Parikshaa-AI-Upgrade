import java.io.*;
import java.util.*;

public class Main {
    // Wrong: s.replace(x, y) does not change s, because a Java String can never change.
    // It returns a NEW string, and this code throws that new string away and prints the old s.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        StringTokenizer st = new StringTokenizer(br.readLine());
        char x = st.nextToken().charAt(0);
        char y = st.nextToken().charAt(0);
        s.replace(x, y);
        System.out.println(s);
    }
}
