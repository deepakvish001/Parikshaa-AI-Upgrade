import java.io.*;

public class Main {
    // Bug: counts i <= j, so every number is also paired with itself: E(E+1)/2 + O(O+1)/2.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long even = 0, odd = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            if (((long) in.nval) % 2 == 0) even++;
            else odd++;
        }
        long pairs = even * (even + 1) / 2 + odd * (odd + 1) / 2;
        System.out.println(pairs);
    }
}
