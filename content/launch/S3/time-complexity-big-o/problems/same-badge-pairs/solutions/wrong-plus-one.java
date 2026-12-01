import java.io.*;

public class Main {
    // Bug: adds f(f + 1)/2 for each badge, which also pairs every visitor with themself.
    // A badge worn once adds 1 instead of 0, so even all-different badges give n instead of 0.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] f = new int[1000001];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            f[(int) in.nval]++;
        }
        long pairs = 0;
        for (int v = 1; v <= 1000000; v++) pairs += (long) f[v] * (f[v] + 1) / 2;
        System.out.println(pairs);
    }
}
