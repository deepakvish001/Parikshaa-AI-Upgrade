import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        for (long i = 1; i <= n; i++)
            out.println(i * i);          // goes into a buffer, not straight to the screen
        out.flush();                     // forget this and nothing is printed
    }
}
