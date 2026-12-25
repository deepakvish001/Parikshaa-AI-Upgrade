Two sorters each hold a stack of letters with pin codes, smallest on top. Each sorter is a thread and sees only their own stack. They must call out all the codes in one sorted order.

**Write the class `Merger`** with two methods. The first sorter's thread runs `void first(int[] a, IntConsumer out)`, the second's runs `void second(int[] b, IntConsumer out)`, both `throws InterruptedException`. `a` and `b` are sorted, not decreasing.

Each sorter must call `out.accept(code)` for its **own** codes only, and all calls together must be in non-decreasing order. When both have the same code on top, the **first sorter** calls all of its copies before the second calls any. Both methods must return.

The program around the class is written for you. It runs the two threads twice: once the first sorter starts alone, once the second does.
