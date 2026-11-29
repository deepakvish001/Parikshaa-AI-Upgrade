import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String a = st.nextToken(), b = st.nextToken(), c = st.nextToken();
        if (a.equals(b)) System.out.println(a + " and " + b + " are the same");
        if (c.compareTo(a) < 0) System.out.println(c + " comes before " + a);
        else System.out.println(a + " comes before " + c);
        System.out.println("compare gives " + (a.compareTo(c) > 0 ? "positive" : "zero or negative"));
    }
}
