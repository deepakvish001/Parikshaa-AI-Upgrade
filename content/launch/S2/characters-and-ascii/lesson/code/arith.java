public class Main {
    public static void main(String[] args) {
        char c = 'c';
        char next = (char) (c + 1);                  // 'd'; c + 1 is an int, so cast back
        System.out.println(next);
        System.out.println((char) ('a' + 25));       // 'z': the 26th letter
        System.out.println(c - 'a');                 // position of 'c' in the alphabet, from 0
        char d = '7';
        int value = d - '0';                         // the digit 7 as a number
        System.out.println(value * 2);
    }
}
