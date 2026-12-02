import java.io.*;
import java.util.*;

// Tempting patch: "for a negative sum, / rounds the wrong way, so subtract 1". That is only
// right when n does not divide s. For 4 values of -3, s = -12, it prints -4 -3 instead of -3 -3.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long s = 0;
        for (int i = 0; i < n; i++) s += Long.parseLong(st.nextToken());
        long lo = s / n;
        if (s < 0) lo--;
        long hi = lo + (s % n != 0 ? 1 : 0);
        System.out.println(lo + " " + hi);
    }
}
