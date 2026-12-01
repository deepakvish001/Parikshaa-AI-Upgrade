A correct solution can still get Time Limit Exceeded because its reading and printing are slow. Inputs with 10^6 numbers and answers with 10^5 lines are common in contests. With default settings, C++ `cin` and `cout`, and Java `Scanner` and `System.out.println`, can spend more time on I/O than on the real work.

This chapter fixes that once. You learn what a **buffer** and a **flush** are, the 2 C++ lines and the Java reader and writer that make I/O fast, how to read a whole line after numbers, and how to print debug messages that do not spoil the answer. At the end you have your own **template**: the file you start every problem from, where every line has a reason.

> **Note:** Fast I/O does not rescue a slow algorithm. An O(n^2) idea for n = 10^6 fails with any template. Fast I/O removes a constant cost, and on big inputs that constant can decide the verdict.
