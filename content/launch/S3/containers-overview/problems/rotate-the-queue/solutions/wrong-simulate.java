import java.io.*;
import java.util.*;

public class Main {
    // Bug: moves the front name to the back k times for every run, one tick at a time.
    // The answer is right, but k can be 10^18 ticks, so this never finishes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int m = Integer.parseInt(st.nextToken());
        ArrayDeque<String> line = new ArrayDeque<>();
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < n; i++) line.addLast(st.nextToken());
        st = new StringTokenizer(br.readLine());
        for (int i = 0; i < m; i++) {
            long k = Long.parseLong(st.nextToken());
            for (long t = 0; t < k; t++) line.addLast(line.pollFirst());
        }
        System.out.println(String.join(" ", line));
    }
}
