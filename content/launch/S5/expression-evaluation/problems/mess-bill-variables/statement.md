Rawat bhaiya runs the mess of Tagore Hostel. He keeps the month's bill in a notebook where every line gives a **name** to a total, for example `rice=40*25`. Later lines can use the names already written: `dal=rice-(3*25+10)`. A name can also be written again, and then it gets a new value: `rice=rice+dal*2` uses the old value of `rice` on the right side and then replaces it.

You get the `m` lines of the notebook, in order. Each line is `name=expression`, with no spaces. **For each line, print the value that the name gets.**

The rules of an expression:

- It has numbers, names, the operators `+ - *` and brackets `( )`.
- A number has 1 to 10 digits, no leading zero (but `0` itself is allowed), and is at most `10^9`.
- A name has 1 to 10 lowercase letters. Every name used on the right side has been given a value on an earlier line.
- `*` is done before `+` and `-`. Operators of the same level go from left to right, so `10-4-3` is `3`.
- Every operator has an operand on both sides: there is no unary minus.
- Every bracket is closed. Brackets can be nested very deep (tens of thousands of levels), so do not use recursion: use stacks.

Every value in the notebook (every name's value and every result on the way) is between `-10^18` and `10^18`. Use 64-bit integers (`long long` in C++ and C, `long` in Java, `BigInt` in JavaScript).

Write a function `runLine(line, table)` (in Python: `run_line(line, table)`; in C: `run_line(line)`, with the table kept in global arrays) that computes the value of one line, stores it in the table of names, and returns it.
