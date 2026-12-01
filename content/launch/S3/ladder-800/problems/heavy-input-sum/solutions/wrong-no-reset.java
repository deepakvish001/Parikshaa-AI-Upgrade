import java.io.*;
import java.util.*;

// Declares total once, before the loop over trucks, so every truck's total also holds
// all the crates of the trucks before it.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StreamTokenizer st = new StreamTokenizer(br);
        st.nextToken();
        int t = (int) st.nval;
        StringBuilder out = new StringBuilder();
        long total = 0;
        for (int truck = 0; truck < t; truck++) {
            st.nextToken();
            int n = (int) st.nval;
            for (int i = 0; i < n; i++) {
                st.nextToken();
                total += (long) st.nval;
            }
            if (truck > 0) out.append(' ');
            out.append(total);
        }
        System.out.println(out);
    }
}
