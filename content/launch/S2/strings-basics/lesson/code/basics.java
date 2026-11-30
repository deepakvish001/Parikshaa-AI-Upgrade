public class Main {
    public static void main(String[] args) {
        String s = "Parikshaa";
        System.out.println("length " + s.length());
        System.out.println("first " + s.charAt(0) + ", last " + s.charAt(s.length() - 1));
        s = "p" + s.substring(1);       // a Java String cannot change: build a new one
        System.out.println(s);
    }
}
