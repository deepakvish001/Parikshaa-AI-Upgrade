Your program gets 2 limits from the judge: a **time limit** and a **memory limit**, often 256 MB. The last 2 lessons were about time. This one is about memory: where your variables live, how much room they take, and why some programs crash before they print anything.

Here is a common story. You declare `int a[10000000];` inside `main`, and the program dies with a Runtime Error on the very first test, even on an empty input. The memory limit was 256 MB, and 10^7 `int` is only 40 MB. So what went wrong? The array went to the **stack**, and the stack is much smaller than the memory limit.

The same idea explains other crashes too: a recursion that goes 10^6 calls deep, and a Java `ArrayList<Integer>` that uses 5 times more memory than you planned.

By the end you will be able to look at a problem and say, in a few seconds, "a 5000 × 5000 grid of `long long` is 200 MB, it fits, and it must not be a local variable".
