Each example starts from a version with 1 I/O mistake. The fixed programs follow, in order.

**Worked example 1: running totals.** Print the total after each of n numbers. The 1st try used `cout << total << endl;` and `System.out.println(total);`. The numbers are right, but for n = 10^5 that is 100000 `write` calls, as the count in "Why I/O can be slow" showed. The fix changes 1 line: `'\n'` in C++, `out.println` on a `PrintWriter` in Java, plus `out.flush()` at the end.

**Worked example 2: words per line.** Read n, then n lines, and print the number of words in each. The 1st try in C++:

```cpp
int n;
cin >> n;
for (int i = 0; i < n; i++) {
    string line;
    getline(cin, line);
    // count the words of line, print the count
}
```

For the lines `the quick  brown fox`, `  jumps   over` and `the lazy dog  `, it printed `0`, `4`, `2`, not `4`, `2`, `3`. The 1st `getline` got the empty rest of the line with n, and the last line was never read. Java with `sc.nextInt()` and `sc.nextLine()` printed the same. Fix: `cin.ignore(numeric_limits<streamsize>::max(), '\n')` after `cin >> n`; in Java, read line 1 with `br.readLine()` and parse it.

**Worked example 3: debug output.** Print the 1st day the balance goes below 0, or -1. While testing you want each day's balance, so print it to **stderr** (`cerr`, `System.err`) and the answer to stdout. The terminal shows both:

```text
day 1: balance 5
day 2: balance 3
day 3: balance -1
day 4: balance 0
day 5: balance -3
day 6: balance -1
first negative day = 3
```

The judge compares only stdout and sees just the last line. Check it locally with `./a < in.txt 2>/dev/null`. On `cout`, the debug lines would make every test Wrong Answer.

> **Note:** `cerr` flushes after every item, so 10^5 debug lines can still cost the time limit. Remove them before the final submit.
