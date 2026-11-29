import java.io.*;

public class Main {
    // The first letter of s that appears exactly once, or '-' if there is none.
    static char firstUnique(String s) {
        int[] cnt = new int[26];
        // TODO: count every letter, then walk s again and return the first with count 1
        return '-';
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();
        System.out.println(firstUnique(s));
    }
}
