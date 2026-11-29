import java.io.*;
import java.util.*;

public class Main {
    // n schools each get k sticker sheets, and every sheet has s stickers. n, k, s <= 10^6.
    // The total n * k * s can reach 10^18: it needs long, and the multiplication must happen in long.
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        long n = Long.parseLong(st.nextToken()), k = Long.parseLong(st.nextToken()), s = Long.parseLong(st.nextToken());
        System.out.println(n * k * s);
        int ni = 1000000, ki = 1000000;
        System.out.println((long) ni * ki);   // the cast makes the multiplication 64-bit
    }
}
