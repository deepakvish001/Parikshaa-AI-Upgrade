import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String w = br.readLine().trim();
        for (int i = 0; i < w.length(); i++)
            System.out.println(i + " " + w.charAt(i));
        StringBuilder rev = new StringBuilder();
        for (int i = w.length() - 1; i >= 0; i--) rev.append(w.charAt(i));
        System.out.println("reversed: " + rev);
    }
}
