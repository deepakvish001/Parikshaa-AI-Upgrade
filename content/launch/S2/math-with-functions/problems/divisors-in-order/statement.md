You get numbers `n`. **For each `n`, print all the divisors of `n` in increasing order, on one line.** A number `d` is a divisor when `d` divides `n` with nothing left over.

Write a function `printDivisors(n)` that prints them **without storing them in an array**, with two loops:

- loop 1 walks `i` up from 1 while `i * i <= n` and prints every `i` that divides `n`;
- loop 2 walks `i` back down to 1 and prints the partner `n / i` of every divisor `i`, but **skips the square root** (when `i * i == n`, the partner is `i` itself, already printed).

The numbers on a line are separated by single spaces. For `n = 1` the line is just `1`.
