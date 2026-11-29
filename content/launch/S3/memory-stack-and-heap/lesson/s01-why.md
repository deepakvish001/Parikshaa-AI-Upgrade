The judge gives your program 2 limits: a **time limit** and a **memory limit**, often 256 MB. This lesson is about memory: where your variables live, how much room they take, and why some programs crash before they print anything.

A common story: you declare `int a[10000000];` inside `main`, and the program dies with a Runtime Error on the first test, even on a tiny input. 10^7 `int` is only about 38 MB, far under 256 MB. So what went wrong? The array went to the **stack**, and the stack is much smaller than the memory limit.

By the end you will look at a problem and say: "a 5000 × 5000 grid of `long long` is about 191 MB; it fits, and it must not be a local variable".
