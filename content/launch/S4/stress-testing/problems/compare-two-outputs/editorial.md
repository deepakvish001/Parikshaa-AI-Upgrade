## Problem

**For each of `T` tests you get the lines a brute printed and the lines a fast program printed. 2 lines match if they are equal after removing the spaces at their end. Print `ALL MATCH` if every test matches; otherwise print the first test, the first line number where the outputs differ, and both lines (or `missing` for a side that has no such line).**

```
Input:
2
1
NO
1
NO
2
5
10
3
5
10
15

Output:
DIFF test 2 line 3
brute: missing
fast: [15]
```

Test 1 is `NO` against `NO`: a match. In test 2 the brute printed 2 lines and the fast program 3. Lines 1 and 2 match, and at line 3 only the fast program has something. So the first difference is test 2, line 3.

## Understand The Problem

This is the smallest piece of a stress test, and the one people write in 30 seconds and get wrong. A stress test runs 2 programs on the same input and asks: **did they print the same thing?** If the compare step is too loose, a real bug slips through and you trust a wrong program. If it is too strict, you chase "differences" that the judge would never count.

So the statement defines "the same" exactly, and our job is to follow that definition to the letter:

- **Spaces at the end of a line are ignored.** Most judges do this, because a program that prints `3 ` instead of `3` is not wrong.
- **Everything else counts.** Spaces at the start, spaces in the middle, upper and lower case, `05` against `5`: all different.
- **An empty line is a real line.** It matches a line of only spaces (both become empty after removing end spaces). But it does **not** match a line that is not there.
- **The number of lines counts.** 2 outputs match only if they have the same number of lines and every pair matches.

The shape of the solution:

```
for each test: walk j = 1 .. max(a, b): side A line j (or "missing"), side B line j (or "missing") -> first j where they differ
no test differs -> ALL MATCH
```

> **Note:** Before you write a compare, say the rule in 1 sentence, including what happens to a missing line. "Lines are equal after cutting end spaces, and a missing line equals nothing" is a rule you can code. "Ignore whitespace" is not: it does not say which whitespace.

### Questions about the input

- How many tests? **From 1 to 100.**
- How many lines per output? **From 0 to 1000,** and at most `10^4` in all. An output with 0 lines is allowed.
- What is in a line? **0 to 60 characters,** spaces and printable symbols. A line can be empty, can start with spaces and can end with spaces.
- Can a line look like a number? **Yes,** and it can even look like a count. That is why we must read by **position**: after the count `a`, the next `a` lines belong to the output, whatever they look like.

### Questions about the output

- How is a line printed? **Inside square brackets, with its end spaces removed.** So an empty line is `[]`, and a line with leading spaces shows them: `[  5]`.
- What if a side has no line `j`? **The word `missing`, without brackets.** That keeps a line whose text is the word "missing" (printed `[missing]`) apart from a line that is not there.
- Do we look at later tests after a difference? **No.** The first test that differs, its first line, then stop.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** test 1 is `3`, `10 20 30`, `OK` against `3`, `10 20 30   `, `OK`; test 2 is `YES`, `2 1` against `YES  `, `2 1` → `ALL MATCH`.

**Why this example?** The only differences are spaces at the end of lines, which the rule ignores. A compare that does not cut end spaces reports a difference here that no judge would count.

**Example 2:** the sample above → `DIFF test 2 line 3`, `brute: missing`, `fast: [15]`.

**Why this example?** The outputs differ only in their number of lines. The first difference is at a line number that exists on 1 side only.

**Example 3:** 1 test, `5` against `  5` → `DIFF test 1 line 1`, `brute: [5]`, `fast: [  5]`.

**Why this example?** The difference is 2 spaces at the **start**. It is not in the samples, and it is exactly the case where a popular shortcut fails.

Let's run Example 2 from the beginning, line by line:

- Test 1: `a = 1`, `b = 1`. Line 1: `NO` and `NO`. Match. Test 1 matches.
- Test 2: `a = 2`, `b = 3`. We walk `j = 1, 2, 3`.
- `j = 1`: `5` and `5`. Match.
- `j = 2`: `10` and `10`. Match.
- `j = 3`: the brute has no line 3; the fast program has `15`. **Different.** Print `DIFF test 2 line 3`, `brute: missing`, `fast: [15]`, and stop.

Observations:

- **We need `max(a, b)` steps,** not `min(a, b)`: the difference can be in the lines that only 1 side has.
- **"Missing" must be a value of its own.** In Python `None`, in Java `null`, in C++ a separate `bool`.
- **Removing end spaces is 1 small function,** used on both sides.
- **Reading must be by lines,** because `cin >> word` or `split()` would lose empty lines and spaces.

### Brute force

The plain way builds 2 lists of the same length and looks at all differences:

```
for each test:
    A = cleaned brute lines, B = cleaned fast lines   (cleaned = end spaces removed)
    pad the shorter list with MISSING until both have max(a, b) items
    D = every j where A[j] != B[j]
    if D is not empty: print test, D[0] + 1, A[D[0]], B[D[0]]; stop
print ALL MATCH
```

It is clearly correct: after padding, "the 2 outputs differ at `j`" is exactly "`A[j] != B[j]`", and `MISSING` never equals a real string. It does a little extra work (it finds all differences, not just the first), and it is still fast here: at most `10^4` lines of 60 characters, about 6 · 10^5 character comparisons in all. So for this problem the brute and the optimal have the same cost; the brute's value is that it is **written differently**, so the 2 are unlikely to share a bug. That is exactly what a stress test needs.

### The tempting shortcuts, and why the samples do not catch them

Here are 3 compares that people really write. All 3 pass the 3 samples.

**Shortcut 1: compare only the line counts.** "If both printed the same number of lines, the content is probably fine, and the counts are what usually breaks." On the samples it works: sample 1 has equal counts and is a match, and in samples 2 and 3 the counts differ and the first difference is at line `min(a, b) + 1`. **But this gives the wrong answer!** For 1 line `7` against 1 line `8` it prints `ALL MATCH`. A compare that never looks at the content would bless almost any wrong answer, which is the opposite of its job.

**Shortcut 2: treat a missing line as an empty line.** This one is very natural in code: `string y = j < b ? fast[j] : "";`. On the samples it works, because their missing lines would be compared with `15` and `1 1`, which are not empty. **But this gives the wrong answer too!** If the fast program prints 1 extra empty line, the compare sees `""` against `""` and says `ALL MATCH`. Many judges do treat a trailing blank line as harmless, but our rule says the number of lines counts, and the fast program really did print something else.

**Shortcut 3: use `trim()` (or `strip()`).** "I need to ignore spaces, `trim()` ignores spaces." On the samples it works: no line in them starts with a space. **But it removes the spaces at the start too.** `5` against `  5` becomes `5` against `5`, a match, although the rule says start spaces count. And when the outputs do differ, it prints the lines without their start spaces, so the printed lines are wrong as well.

> **Note:** `trim()` in Java and `strip()` in Python remove spaces at **both** ends. For "end spaces only" you need `rstrip(" ")` in Python, or a small loop that pops spaces from the back in C++ and Java.

### How a stress test finds it

We can stress the compare itself. The brute is the "pad and compare the printed forms" idea above; the fast one is the shortcut we doubt. The generator builds 2 outputs of 0 to 2 lines each from a tiny pool of lines that are easy to confuse: `""`, `" "`, `"5"`, `" 5"`, `"5 "` and `"6"`. Tiny pools find tiny counterexamples.

Here is the loop in C++, testing shortcut 3 (`trim` at both ends). The brute uses a neat trick: it compares the **printed forms**, `[...]` or `missing`, so a missing line and an empty line can never look equal.

```cpp
#include <bits/stdc++.h>
using namespace std;

string cut(string s) {  // remove the spaces at the end only
    while (!s.empty() && s.back() == ' ') s.pop_back();
    return s;
}
string side(const vector<string>& v, size_t j) { return j < v.size() ? "[" + cut(v[j]) + "]" : "missing"; }

string brute(const vector<string>& x, const vector<string>& y) {
    for (size_t j = 0; j < max(x.size(), y.size()); j++)
        if (side(x, j) != side(y, j)) return "line " + to_string(j + 1) + ": " + side(x, j) + " " + side(y, j);
    return "ALL MATCH";
}

string trimBoth(string s) {  // the idea we doubt: trim() at both ends
    size_t i = s.find_first_not_of(' ');
    return i == string::npos ? "" : cut(s.substr(i));
}
string fast(const vector<string>& x, const vector<string>& y) {
    for (size_t j = 0; j < max(x.size(), y.size()); j++) {
        string a = j < x.size() ? "[" + trimBoth(x[j]) + "]" : "missing";
        string b = j < y.size() ? "[" + trimBoth(y[j]) + "]" : "missing";
        if (a != b) return "line " + to_string(j + 1) + ": " + a + " " + b;
    }
    return "ALL MATCH";
}

int main() {
    const vector<string> pool = {"", " ", "5", " 5", "5 ", "6"};
    for (int seed = 1; seed <= 100000; seed++) {
        mt19937 rng(seed);
        vector<string> x(rng() % 3), y(rng() % 3);  // 0 to 2 lines each
        for (auto& s : x) s = pool[rng() % pool.size()];
        for (auto& s : y) s = pool[rng() % pool.size()];
        string want = brute(x, y), got = fast(x, y);
        if (want != got) {
            printf("seed %d\n%zu\n", seed, x.size());
            for (auto& s : x) printf("%s|\n", s.c_str());  // | shows where each line ends
            printf("%zu\n", y.size());
            for (auto& s : y) printf("%s|\n", s.c_str());
            printf("brute: %s\nfast:  %s\n", want.c_str(), got.c_str());
            return 0;
        }
    }
    puts("no difference found");
}
```

The same in Java, where the doubted idea is the real `String.trim()`:

```java
import java.util.*;

public class Stress {
    static String cut(String s) {  // remove the spaces at the end only
        int e = s.length();
        while (e > 0 && s.charAt(e - 1) == ' ') e--;
        return s.substring(0, e);
    }
    static String side(String[] v, int j) { return j < v.length ? "[" + cut(v[j]) + "]" : "missing"; }

    static String brute(String[] x, String[] y) {
        for (int j = 0; j < Math.max(x.length, y.length); j++)
            if (!side(x, j).equals(side(y, j))) return "line " + (j + 1) + ": " + side(x, j) + " " + side(y, j);
        return "ALL MATCH";
    }

    static String fast(String[] x, String[] y) {  // the idea we doubt: trim() at both ends
        for (int j = 0; j < Math.max(x.length, y.length); j++) {
            String a = j < x.length ? "[" + x[j].trim() + "]" : "missing";
            String b = j < y.length ? "[" + y[j].trim() + "]" : "missing";
            if (!a.equals(b)) return "line " + (j + 1) + ": " + a + " " + b;
        }
        return "ALL MATCH";
    }

    public static void main(String[] args) {
        String[] pool = {"", " ", "5", " 5", "5 ", "6"};
        for (int seed = 1; seed <= 100000; seed++) {
            Random rng = new Random(seed);
            String[] x = new String[rng.nextInt(3)], y = new String[rng.nextInt(3)];
            for (int i = 0; i < x.length; i++) x[i] = pool[rng.nextInt(pool.length)];
            for (int i = 0; i < y.length; i++) y[i] = pool[rng.nextInt(pool.length)];
            String want = brute(x, y), got = fast(x, y);
            if (!want.equals(got)) {
                System.out.println("seed " + seed + ": " + Arrays.toString(x) + " vs " + Arrays.toString(y));
                System.out.println("brute: " + want + "\nfast:  " + got);
                return;
            }
        }
        System.out.println("no difference found");
    }
}
```

The C++ loop stops at seed 3: 1 line `" "` against the 2 lines `" 5"` and `"5 "`. The brute says line 1 differs, `[]` against `[ 5]`; the fast one says `[]` against `[5]`. The Java loop stops at seed 7: `" 5"` against `"5 "`, `"5 "`, where the fast one even reports the wrong line number. Printing each line followed by `|` makes the spaces visible; without it you would stare at 2 lines that look the same.

Now **shrink**: delete a line, or replace a line by a shorter one, and keep the change if brute and fast still disagree. The 3 shortcuts end at these smallest failing tests:

- **Counts only:** `1` / `7` against `1` / `8`. Brute: line 1, `[7]` against `[8]`. Shortcut: `ALL MATCH`.
- **Missing as empty:** `0` lines against `1` / (an empty line). Brute: line 1, `missing` against `[]`. Shortcut: `ALL MATCH`.
- **`trim()`:** `1` / `5` against `1` / ` 5`. Brute: line 1, `[5]` against `[ 5]`. Shortcut: `ALL MATCH`.

Each one is 1 or 2 lines long, and each one shows its bug with no explanation needed.

### Optimal

The brute is already linear, so the "optimal" is the same idea without the padding: walk `j` up to `max(a, b)` and stop at the first difference. The important part is not speed but **an exact definition of "equal"**:

```
x = (j < a) ? clean(brute[j]) : MISSING
y = (j < b) ? clean(fast[j])  : MISSING
if x != y: this is the first difference
```

where `clean` removes only `' '` characters from the end.

**Why is it correct?** For a fixed test, the outputs match exactly when `a = b` and every `clean(brute[j]) = clean(fast[j])`. If `a ≠ b`, then at `j = min(a, b)` (0-based) one side is `MISSING` and the other is a string, so the loop finds a difference there or earlier. If `a = b`, the loop compares every pair. So the loop finds a difference if and only if the outputs do not match, and since it walks `j` upwards and the tests in order, the first difference it finds is the first test and the first line.

**C++: read by lines, `bool` for "has a line".**

```cpp
for (int j = 0; j < max(a, b); j++) {
    bool hx = j < a, hy = j < b;
    string x = hx ? clean(brute[j]) : "", y = hy ? clean(fast[j]) : "";
    if (hx != hy || x != y) {
        cout << "DIFF test " << t << " line " << j + 1 << "\n";
        cout << "brute: " << show(hx, x) << "\n" << "fast: " << show(hy, y) << "\n";
        return 0;
    }
}
```

The condition `hx != hy` is what shortcut 2 forgot: 1 side having a line and the other not is a difference, whatever the text.

**Java: `null` for "no line".**

```java
for (int j = 0; j < Math.max(a, b); j++) {
    String x = j < a ? clean(brute[j]) : null;
    String y = j < b ? clean(fast[j]) : null;
    if (!Objects.equals(x, y)) {
        System.out.print("DIFF test " + t + " line " + (j + 1) + "\nbrute: " + show(x) + "\nfast: " + show(y) + "\n");
        return;
    }
}
```

`Objects.equals` handles `null` safely: `null` equals only `null`, never `""`.

## Writing The Solution

Sanity checks first:

- Do you read with `getline` / `readLine` / `split("\n")`, never word by word?
- Is the count line read as a whole line, so that the next `a` lines are exactly the output?
- Does `clean` remove only spaces, and only at the end?
- Does the loop go to `max(a, b)`, with "missing" as its own value?
- Are the lines printed inside `[` `]`, after cleaning, and `missing` without brackets?
- Do you stop after the first difference?

1 reading trap deserves its own paragraph. In C++ it is tempting to read the counts with `cin >> a` and the lines with `getline`. But `cin >> a` stops **before** the newline after the number, so the next `getline` returns the rest of that line, an empty string, and every output is shifted by 1 line. The fix is to read every line, counts included, with `getline` and convert the count with `stoi`, as the reference does. Java has the same trap if you mix a `Scanner`'s `nextInt()` with `nextLine()`. Python's `split("\n")` and JavaScript's `split("\n")` avoid it, but remember that the text ends with a newline, so the list has 1 empty item at the end; reading by position, as we do, simply never looks at it.

[[code-tabs]]

All 5 programs read the input line by line and compare the cleaned lines with a separate marker for a missing line. Java uses a plain `BufferedReader` here instead of the `In` class, because the input is lines, not numbers. The C program keeps each line in a buffer of 128 characters, enough for 60 characters and the newline.

## Testing / Reflection

Let's run the code on Example 1, where every difference is only end spaces.

[[visual:compare-dry-run]]

In test 1 the line `10 20 30   ` loses its 3 end spaces and matches `10 20 30`. In test 2 `YES  ` becomes `YES`. No line differs, so `ALL MATCH` is printed.

**Time complexity:** O(total characters), at most about 6 · 10^5 character steps, since there are at most `10^4` lines of 60 characters.

**Space complexity:** O(characters of 1 test) for the 2 lists of lines; the C version keeps fixed buffers.

Interesting observations:

- **A compare is a definition, not a guess.** Say exactly which spaces are ignored and what a missing line is.
- **Missing is not empty.** Keep a separate marker, `None`, `null` or a `bool`.
- **`trim()` is too strong for "end spaces".** Use `rstrip(" ")` or a loop from the back.
- **Print with visible borders.** Brackets, or `|` at the end, turn invisible spaces into something you can see.
- **Stress the stress tools too.** A broken compare makes every later stress test lie.

How we tested it:

- The brute, which pads both lists and compares printed forms, checked every small test.
- Tests with equal line counts and different text catch "counts only".
- Tests where 1 side has an extra empty line or a line of spaces catch "missing as empty".
- Tests where a line differs only by start spaces catch `trim()`.
- Tests with end spaces everywhere check that end spaces are really ignored.
- Lines such as `missing`, `[1]` and `05` check that the output form and the text compare are exact.

Common mistakes:

- Comparing only the number of lines.
- Treating a missing line as `""`.
- Using `trim()` / `strip()` instead of removing end spaces only.
- Reading with `cin >>` or `split()`, which loses empty lines and spaces.
- Stopping at `min(a, b)` and missing the extra lines.
- Printing the first difference of every test instead of only the first test.

Related problems in this chapter: `coin-greedy-counterexample` (where a whole stress loop finds a wrong bound), `floor-and-ceil-mean` (a bug that hides until negative inputs), and `seeded-generator-stats` (the generator side of a stress test).

Interview follow-ups:

- **What if numbers may differ by a small error, like `1e-6`?** Then compare token by token, and for tokens that are numbers, accept `|x - y| ≤ 1e-6` (or a relative error). That is what a judge's "float checker" does.
- **What if any order of the lines is accepted?** Sort both lists of cleaned lines and compare them; to report where they differ, compare the sorted lists.
- **What if the outputs are huge and do not fit in memory?** Stream both files at the same time, 1 line from each, and keep only the line number.
- **What if a trailing blank line should also be ignored?** Remove empty lines from the end of both lists first, then compare. Say this rule out loud, because it changes the answer for shortcut 2's test.

**Revision card:** read by lines; `clean` = remove end spaces only; walk `j` to `max(a, b)`; missing is its own value; first test, first line; print `[line]` or `missing`.

**A stress test is only as honest as its compare: define "equal" in 1 exact sentence, keep "missing" apart from "empty", and test the compare itself with tiny confusing lines.**
