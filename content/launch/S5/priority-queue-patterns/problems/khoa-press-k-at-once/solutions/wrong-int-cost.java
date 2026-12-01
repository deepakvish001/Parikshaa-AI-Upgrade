import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the total cost is an int. Each lump fits easily, but the heavy lumps are pressed
    // again and again, and the total passes 2147483647 on big tests.
    public static void main(String[] args) throws IOException {
        StreamTokenizer st = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        st.nextToken(); int n = (int) st.nval;
        st.nextToken(); int k = (int) st.nval;
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int i = 0; i < n; i++) { st.nextToken(); heap.add((int) st.nval); }
        int r = (n - 1) % (k - 1);
        if (r != 0) for (int p = 0; p < k - 1 - r; p++) heap.add(0);
        int total = 0;
        while (heap.size() > 1) {
            int press = 0;
            for (int t = 0; t < k; t++) press += heap.poll();
            total += press;
            heap.add(press);
        }
        System.out.println(total);
    }
}
