import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total is an int. Each layer is small, but 10^5 pillars of height up to 10^6
    // can hold about 10^11 units, and the int wraps around past 2147483647.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StreamTokenizer in = new StreamTokenizer(br);
        in.nextToken();
        int t = (int) in.nval;
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            in.nextToken();
            int n = (int) in.nval;
            int[] h = new int[n];
            for (int i = 0; i < n; i++) {
                in.nextToken();
                h[i] = (int) in.nval;
            }
            int water = 0;
            int[] st = new int[n];
            int top = -1;
            for (int i = 0; i < n; i++) {
                while (top >= 0 && h[st[top]] < h[i]) {
                    int bottom = st[top--];
                    if (top < 0) break;
                    int left = st[top];
                    water += (i - left - 1) * (Math.min(h[left], h[i]) - h[bottom]);
                }
                st[++top] = i;
            }
            out.append(water).append('\n');
        }
        System.out.print(out);
    }
}
