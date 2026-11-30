## Problem

**Given `n` carton sizes and `m` prices per packet, print a table of `n` lines and `m` numbers per line, where the cell in line `i` and column `j` is size `i` times price `j`.**

```
Input:
2 3
12 30
150 200 250

Output:
1800 2400 3000
4500 6000 7500
```

Line 1 is the carton of 12 packets at each price: 12 × 150 = 1800, 12 × 200 = 2400 and 12 × 250 = 3000. Line 2 is the carton of 30 packets: 30 × 150 = 4500, 30 × 200 = 6000 and 30 × 250 = 7500.

## Understand The Problem

Let's not jump to code. Let's first read the statement slowly and pull out every fact we need.

Break the statement into parts:

- **Rows are sizes, columns are prices.** Line `i` belongs to size `i`, and inside it the numbers go through the prices in the given order.
- **Every cell is 1 multiplication.** There is no search, no sorting and no clever idea. The maths is done in 1 line.
- **The layout is part of the answer.** Exactly `n` lines, exactly `m` numbers on each, 1 space between neighbours.
- **The output is big.** Up to 60000 cells, and each cell can have 13 digits.

The shape of the solution, before we know it:

```
read the sizes and prices -> for each size, for each price: 1 product -> print the table once
```

> **Note:** This chapter is about the template you use for input and output. Most problems print a few numbers. This one prints close to 1 MB, so it tests the output half of your template: the type of each value, the separator, the row breaks, and how the text reaches the judge.

### Questions about the input

- How many sizes and prices? **`n` and `m` with `n × m ≤ 60000`.** So the table can be 200 × 300, or 1 × 60000, or 60000 × 1.
- How big is 1 value? **From 1 to 10^6.** One value fits in an `int`, which holds up to 2147483647.
- How big is 1 cell? Up to 10^6 × 10^6 = 10^12. That is far past the `int` limit, so a cell needs `long long` in C++ and `long` in Java. Even 46341 × 46341 is already too big for an `int`.

### Questions about the output

- How long can it be? The biggest cell, 1000000000000, has 13 digits. With a space or a newline after it, that is 14 characters. 60000 cells × 14 = 840000 characters, about 840 KB. The judge stops a program at 1 MiB of output, so we are close, but inside.
- What about a space at the end of a line? Our checker ignores spaces at the end of a line and empty lines at the very end. We checked it: a program that prints a space after every value, including the last one in a row, is accepted. But spaces inside a line, and the line breaks themselves, must be exact.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few small cases by hand, and watch what our hands do.

**Example 1:** sizes `12 30`, prices `150 200 250` → `1800 2400 3000` and `4500 6000 7500`.

**Why this example?** It has 2 rows and 3 columns, so rows and columns cannot be confused: a program that swaps them prints 3 lines of 2 numbers. All the cells are small, so here we only test the layout.

**Example 2:** size `1000000`, price `1000000` → `1000000000000`.

**Why this example?** Both factors fit in an `int`, and the product does not. It is the smallest test that shows whether the multiplication really happens in 64 bits.

**Example 3:** sizes `5 1 1000000`, price `999999` → `4999995`, `999999` and `999999000000`, each on its own line.

**Why this example?** It has only 1 column. The answer is 3 lines with 1 number each, not 1 line with 3 numbers. It also mixes a 6-digit cell with a 12-digit one.

What did we do by hand? For each size, we went through the prices left to right, multiplied, wrote the result, and put a space before the next one. At the end of the prices we started a new line. That is 2 nested loops, sizes outside and prices inside.

Observations:

- The work is exactly `n × m` multiplications, at most 60000. Time is not the problem.
- The product must be computed in 64 bits, not just stored in 64 bits.
- The real job is printing 840 KB of exact text.

### Brute force

Let's first write something we are sure is correct. In Python it is 2 lines.

```
for each size x:
    print(*[x * y for y in prices])
```

`print(*list)` puts 1 space between the values and a newline at the end, which is exactly the layout. Python integers never overflow. This is O(n × m) and is fast enough even for the largest test in Python. We keep it as the checker for the small tests.

> **Note:** In this problem the brute force and the optimal solution do the same arithmetic. The difference between a correct and a wrong submission is entirely in the details of the output. That is why this problem sits in the input and output chapter.

### Optimal

Here is the plan for C++.

```
read n, m
read sizes into vector<long long> a, prices into vector<long long> b
string out
for i in 0..n-1:
    for j in 0..m-1:
        if j > 0: out += ' '
        out += to_string(a[i] * b[j])
    out += '\n'
cout << out
```

Why is this correct? The outer loop makes 1 line per size, in order. The inner loop makes 1 number per price, in order, with a space before every number except the first. After the inner loop comes exactly 1 newline. So the string has `n` lines with `m` numbers each, and each number is the product we want.

Here is the tempting wrong turn. Someone stores the sizes and prices in `int`, because each value fits, and writes `long long v = a[i] * b[j];`, because they know the product is big. It looks safe: the result goes into a `long long`. **But this gives the wrong answer!** C++ computes `a[i] * b[j]` first, in the type of its operands, which is `int`. The overflow happens during the multiplication. Only the already broken result is then copied into the `long long`. On Example 2 the program prints `-727379968` instead of `1000000000000`. In practice the true product wraps around by a multiple of 2^32: 1000000000000 - 233 × 4294967296 = -727379968. In C++ signed overflow is also undefined behaviour, so never count on the wrap.

There are 3 fixes. Store the values in `long long`, as the reference does. Or cast 1 factor: `1LL * a[i] * b[j]` or `(long long)a[i] * b[j]`. Java has exactly the same trap: `long v = a[i] * b[j];` with `int[]` arrays overflows first. There the fix is `long[]` arrays, or `(long) a[i] * b[j]`.

The second wrong turn is a Java one, and it hides inside the separator. To put a space after each value, someone writes `out.append(v + ' ');`. It reads like "the value, then a space". But `' '` is a `char`, and in Java a `char` is a small number: the space is 32. `v + ' '` is therefore `long + char`, which is the number `v + 32`. On Example 1 the first row becomes `183224323032`: the values 1832, 2432 and 3032 glued together with no spaces at all. The fix is to append twice, `out.append(v).append(' ')`, or to use a string, `v + " "`. C++ has the same trap with `cout << v + ' '`, which also prints the number `v + 32`.

The third wrong turn is the layout itself. If the outer loop goes over the prices and the inner loop over the sizes, every value is right but the table is turned on its side: `m` lines of `n` values. On Example 3 that prints 1 line, `4999995 999999 999999000000`, instead of 3 lines. And a program that puts a space after every value but prints only 1 newline at the very end puts all the cells on 1 line. Its trailing space would be forgiven; its missing row breaks are not.

Now the speed of printing. Every fast template says: never `endl`, always `'\n'`. `endl` writes a newline and then flushes, which means 1 system call that hands the text to the judge right now. We wanted to know if this problem could punish `endl` with a time limit, so we measured on our judge. A C++ program that uses `endl` after each row, without `sync_with_stdio(false)`, took about 80 ms on the 60000 × 1 table, which has 60000 rows. A program that flushes after every single value took about 110 to 130 ms. The reference, with 1 string and 1 write, took about 10 to 20 ms. Earlier, with 500000 one-digit values and `endl` after each, we measured about 640 ms. All of these are slower, but all are inside the 1 second limit.

Java behaves the same way, only more so. `System.out.print` for every value and `System.out.println` after each row took about 340 to 450 ms on our largest tables, against about 90 to 150 ms for the reference with a `StringBuilder` and a `PrintWriter`. With 500000 values it was about 1.8 s, very close to the 2 second limit, but the 1 MiB output cap does not allow a test that big here.

> **Note:** So this problem does not use a time limit to catch slow printing. On a busy judge the gap between "slow" and "too slow" was not wide enough to give a fair, repeatable verdict. Every wrong solution here fails with a clear wrong answer. Still, slow printing is real waste: 3 to 8 times the time of the reference. On a problem with a larger output limit it is a real time limit.

Why is 1 big write so much cheaper? Writing to the screen, a file or the judge's pipe is done by the operating system. Each request, called a system call, has a fixed cost, whether it carries 1 byte or 64 KB. A buffered stream collects your text in memory and makes 1 request when the buffer is full. `endl` and a flush after every value force a request every time, so 60000 values become 60000 requests. Building the whole table in 1 string goes one step further: the program makes only a handful of requests in total.

**C++.** The reference keeps `a` and `b` as `vector<long long>`, so every product is 64-bit. It reserves about 14 bytes per cell in 1 `string`, appends `to_string(v)` with `' '` and `'\n'`, and prints it with 1 `cout << out` after `ios::sync_with_stdio(false); cin.tie(nullptr);`.

**Java.** The reference reads with `BufferedReader` and `StringTokenizer`, keeps `long[]` arrays, appends to 1 `StringBuilder` with `append(v)` and `append(' ')`, and prints through a `PrintWriter` with `flush()` at the end. A forgotten `flush()` would print nothing at all.

**Python.** It builds each row with `" ".join(...)`, keeps the rows in a list, and writes everything with 1 `sys.stdout.write`. Python integers never overflow.

**JavaScript.** A cell is at most 10^12, below 2^53, so plain numbers multiply exactly. The rows are joined once and written once.

**C.** The same plan with `long long`, 1 big buffer filled by `sprintf`, and 1 `fwrite`.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Is the product computed in 64 bits, not just stored there?
- Is there exactly 1 space between values and exactly 1 newline after each row?
- Are rows the sizes and columns the prices?
- Is the separator a `char` appended on its own, never added to a number?
- Is the output built once and printed once, with `'\n'` and no `endl`?

[[code-tabs]]

The C++ code multiplies 2 `long long` values for each cell, appends them to 1 string with spaces and newlines, and prints the string once. The Java code does the same with `long[]`, a `StringBuilder` and a `PrintWriter`. The Python version builds 1 joined string per row and writes all rows together.

## Testing / Reflection

Let's run the code on sample 1 and watch the cells fill each row.

[[visual:chart-dry-run]]

Row 1 takes size 12. Column 1 gives 12 × 150 = 1800, column 2 gives 12 × 200 = 2400, column 3 gives 12 × 250 = 3000, and the row becomes the line `1800 2400 3000`. Row 2 takes size 30 and gives 4500, 6000 and 7500. The table has 2 lines with 3 numbers each, and it is written in 1 go.

Notice what the program never does. It never keeps the table as a grid of numbers, and it never prints a cell the moment it is ready. Each number becomes text at once and joins the row, each row joins the output, and the output leaves the program only at the very end. That order is the whole template for large output.

### Checking it at home

A big output is hard to check by eye, so let the machine count. Save a big test as `big.txt`, then run:

```
./main < big.txt > out.txt
wc -l out.txt
wc -c out.txt
head -c 300 out.txt
```

`wc -l` counts the lines: it must be `n`. `wc -c` counts the bytes: for the largest table of 10^6 × 10^6 cells it is 840000. `head -c 300` shows the start, where a glued row like `183224323032` or a negative number is easy to spot. To time it, put `time` in front of `./main`. Try it once with `endl` and once with `'\n'` and see the difference on your own machine.

**Time complexity:** O(n × m). There is 1 multiplication and 1 number conversion per cell.

**Space complexity:** O(n × m) for the output string, at most about 840 KB, plus O(n + m) for the values.

Interesting observations:

- **The type of a product is the type of its factors.** Storing an `int * int` in a `long long` is too late.
- **In Java, `char` is a number.** `v + ' '` is arithmetic, `v + " "` is text.
- **The checker forgives trailing spaces, but not missing line breaks.** Know what your judge forgives before you rely on it; many judges forgive the same, some do not.
- **`endl` and print-per-value are slow, but not always fatal.** Here they cost 3 to 8 times the reference time and still passed. The clean habit costs nothing: build once, print once.

How we tested it:

- The brute force, with `print(*row)`, checked every small test.
- Products near 10^12, and the edge cases 46341 × 46340 and 65536 × 32768 = 2^31, catch the `int` multiplication.
- Tables with `n ≠ m`, including 1 row, 1 column, 60000 × 1 and 1 × 60000, catch swapped loops and missing row breaks.
- Tables of 60000 cells of 13 digits each give the longest output, 840000 bytes, below the 1 MiB cap.

Common mistakes:

- `long long v = a[i] * b[j];` with `int` values.
- `out.append(v + ' ')` in Java, or `cout << v + ' '` in C++.
- Loops in the wrong order: prices outside, sizes inside.
- Only 1 newline at the very end.
- `endl` after every value or row, or `System.out.print` per value, which is slower but passed here.

Related problems in this chapter: `many-cases-template` (one template for many test cases, with per-case resets and the output joined once) and `scattered-number-tokens` (numbers spread over lines in odd places, read with a token reader).

Interview follow-ups:

- **What if every cell must be printed in rupees with 2 decimals, like `18.00`?** Keep the product in paise as an integer and print `v / 100`, a dot, and `v % 100` with 2 digits. Do not divide by `100.0` and print a `double` with `cout`: by default it shows only 6 significant digits, so a large value comes out in scientific notation.
- **What if the table can be 10 times bigger than the output limit?** Then it cannot be printed at all, and the task must ask for something smaller, such as the sum of each row or 1 cell per question.
- **What if memory is tight and the 840 KB string is too much?** Print row by row into a buffered stream: 1 `cout << rowString` per row with `'\n'`, still no `endl`. The buffer does the batching for you.
- **What if the judge compared the output with a strict checker that does not forgive trailing spaces?** Then the `if (j > 0)` before each space, as in the reference, is the safe habit. It costs nothing and works on every judge.

**Revision card:** for a large table, compute each cell in 64 bits (`long long` values, or `1LL *`), put exactly 1 `' '` between values and 1 `'\n'` after each row, build everything in 1 `string` or `StringBuilder`, and print once. In Java never write `v + ' '`. Trailing spaces are forgiven by our checker, missing row breaks are not.

**Make the product 64-bit before it is computed, append the separator as text, and print the whole table in 1 write.**
