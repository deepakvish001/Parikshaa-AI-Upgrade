import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        String s = in.next();
        int p = 1;
        // try every mirror start, longest first, building its reverse 1 letter at a time
        for (int len = n; len >= 1; len--) {
            String rev = "";
            for (int i = 0; i < len; i++) rev = s.charAt(i) + rev;
            if (rev.equals(s.substring(0, len))) {
                p = len;
                break;
            }
        }
        String front = new StringBuilder(s.substring(p)).reverse().toString();
        System.out.println(n - p);
        System.out.println(front + s);
    }
}
