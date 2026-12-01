public class Main {
    public static void main(String[] args) {
        int n = 6;
        long[] sq = new long[n];
        for (int i = 0; i < n; i++) sq[i] = (long) (i + 1) * (i + 1);   // box i holds (i + 1) squared
        for (int i = 0; i < n; i++) System.out.println("sq[" + i + "] = " + sq[i]);
    }
}
