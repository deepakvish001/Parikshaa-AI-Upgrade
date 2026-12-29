**Write the class `Merger`** so that two threads call out the codes of two sorted arrays in one sorted order. The first thread runs `void first(int[] a, IntConsumer out)`, the second `void second(int[] b, IntConsumer out)`, both `throws InterruptedException`. `a` and `b` are sorted, not decreasing.

Each sorter must call `out.accept(code)` for its **own** codes only, and all calls together must be in non-decreasing order. When both have the same code on top, the **first sorter** calls all of its copies before the second calls any. Both methods must return.

The program around the class is written for you. It runs the two threads twice: once the first sorter starts alone, once the second does.
