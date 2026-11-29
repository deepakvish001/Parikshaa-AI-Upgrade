import java.io.*;
import java.util.*;

public class Main {
    // b to the power e, for e >= 0, with b^0 = 1.
    static long power(long b, int e) {
        // TODO: base case e == 0, else b * power(b, e - 1)
        return 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long b = Long.parseLong(st.nextToken());
        int e = Integer.parseInt(st.nextToken());
        System.out.println(power(b, e));
    }
}
