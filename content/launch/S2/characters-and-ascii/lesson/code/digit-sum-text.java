import java.io.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String code = br.readLine().trim();     // a ticket code such as "AB12C7"
        int digitSum = 0, letters = 0;
        for (char c : code.toCharArray()) {
            if (c >= '0' && c <= '9') digitSum += c - '0';
            else if (Character.isLetter(c)) letters++;
        }
        System.out.println("digits add up to " + digitSum + ", letters " + letters);
    }
}
