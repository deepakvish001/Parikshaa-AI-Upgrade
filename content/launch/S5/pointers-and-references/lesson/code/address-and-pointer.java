public class Main {
    // Java has no pointer to an int. A small object plays the "box", and a variable
    // of type Box holds a reference to that box.
    static class Box {
        int v;
        Box(int v) { this.v = v; }
    }

    // Swap the numbers inside two boxes: the method gets two references to the boxes.
    static void swapInside(Box p, Box q) {
        int t = p.v;
        p.v = q.v;
        q.v = t;
    }

    public static void main(String[] args) {
        Box x = new Box(10);
        Box p = x;              // p refers to the same box as x
        System.out.println("x = " + x.v + ", *p = " + p.v);
        p.v = 25;               // write into the box p refers to
        System.out.println("after *p = 25: x = " + x.v);
        Box y = new Box(4);
        p = y;                  // p now refers to another box
        p.v = p.v + 1;
        System.out.println("after p = &y and *p = *p + 1: x = " + x.v + ", y = " + y.v);

        // Java has neither int* nor int&. Both swaps below go through references to boxes.
        Box a = new Box(3), b = new Box(7);
        swapInside(a, b);
        System.out.println("swap by pointer: a = " + a.v + ", b = " + b.v);
        swapInside(a, b);
        System.out.println("swap by reference: a = " + a.v + ", b = " + b.v);
    }
}
