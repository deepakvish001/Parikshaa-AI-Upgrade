You wrote a program and it gives the right answer on the sample. You submit it, and the judge says **Time Limit Exceeded**. The code was correct. It was just too slow for the big tests.

This chapter teaches you to see that coming **before** you submit. The idea is simple: count how much work the code does, as a formula in n, the size of the input. Then keep only the part of the formula that grows fastest. That part is called the **Big-O** of the code.

Why not just time the program? Because the time depends on the computer, the compiler and the test. A count does not. If you know your code does about n² steps and n can be 10^5, you know it needs about 10^10 steps. At roughly 10^8 simple steps per second, that is 100 seconds. No judge waits that long.

Memory works the same way. A table of n × n numbers looks harmless for n = 100, and it is 400 MB for n = 10^4. Counting tells you that too.

You already have the maths from the last chapter: powers, log₂ n, the sum formulas and the harmonic sum. Now we use it on real loops. By the end you will look at a nested loop and say its Big-O in a few seconds, and you will know the hidden costs in C++ and Java that make "one line" of code secretly slow.
