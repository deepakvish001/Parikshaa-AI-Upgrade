import java.io.*;
import java.util.*;

// Tempting: "the mean is small, so an int sum is fine". Java even compiles "sum += aLong"
// for an int sum (the += hides a cast), and the sum wraps around past 2^31 - 1.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int sum = 0;
        for (int i = 0; i < n; i++) sum += Long.parseLong(st.nextToken());
        long lo = Math.floorDiv((long) sum, (long) n);
        long hi = -Math.floorDiv(-(long) sum, (long) n);
        System.out.println(lo + " " + hi);
    }
}
