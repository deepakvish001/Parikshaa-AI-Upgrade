public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i <= 9; i++) {
            if (i > 0) sb.append(',');      // append adds at the end, no full copy
            sb.append(i);
        }
        String s = sb.toString();
        System.out.println(s);
        System.out.println("length " + s.length());

        StringBuilder big = new StringBuilder();
        for (int i = 0; i < 100000; i++) big.append('x');   // fast: about 10^5 steps
        System.out.println("big length " + big.length());
    }
}
