The maths club of a school in Pune plays a game every Friday. The teacher writes `n` whole numbers on the board. Some are big, some are **negative**, and some are **zero**. Team Even gets a point for every even number, and Team Odd gets a point for every odd number.

**How many numbers on the board are even, and how many are odd?**

Write two functions:

- `countEven(a)` returns how many numbers in the array `a` are even;
- `countOdd(a)` returns how many numbers in `a` are odd.

The program around them reads the input and prints the two answers on one line: the even count first, then the odd count.

A number is even when it leaves remainder 0 after dividing by 2. So 0 is even, and -4 is even too. A number is odd when it is not even, like 7 or -7. Equal numbers each get their own point.
