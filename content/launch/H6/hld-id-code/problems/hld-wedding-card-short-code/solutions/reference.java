import java.io.*;
import java.math.BigInteger;
import java.util.*;

class CardCodes {
    static final String ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

    private static final BigInteger BASE = BigInteger.valueOf(ALPHABET.length());

    private final int width;

    CardCodes(int width) {
        this.width = width;
    }

    String encode(long n) {
        StringBuilder out = new StringBuilder();
        for (; n > 0; n /= ALPHABET.length()) out.append(ALPHABET.charAt((int) (n % ALPHABET.length())));
        while (out.length() < width) out.append(ALPHABET.charAt(0));
        return out.reverse().toString();
    }

    BigInteger decode(String text) {
        if (text.length() < width) return null;
        if (text.length() > width && text.charAt(0) == ALPHABET.charAt(0)) return null;
        BigInteger n = BigInteger.ZERO;
        for (char c : text.toCharArray()) {
            int worth = ALPHABET.indexOf(c);
            if (worth < 0) return null;
            n = n.multiply(BASE).add(BigInteger.valueOf(worth));
        }
        return n;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        CardCodes codes = new CardCodes(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("code")) {
                out.append(codes.encode(Long.parseLong(w[1]))).append('\n');
            } else {
                BigInteger n = codes.decode(w.length > 1 ? w[1] : "");
                out.append(n == null ? "bad" : n).append('\n');
            }
        }
        System.out.print(out);
    }
}
