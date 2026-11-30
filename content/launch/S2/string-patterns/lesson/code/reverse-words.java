import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        ArrayList<String> w = new ArrayList<>();
        while (st.hasMoreTokens()) w.add(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int i = w.size() - 1; i >= 0; i--) {
            out.append(w.get(i));
            if (i > 0) out.append(' ');      // a space between words, none at the end
        }
        System.out.println(out);
    }
}
