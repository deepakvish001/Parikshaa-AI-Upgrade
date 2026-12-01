## Problem

**For each of `t` trains, decide whether the clerk's code `c` is exactly the run code of the wagon list `s`: every run of equal letters written as its letter and then its length, with no leading zeros. Print YES or NO; any letter case is accepted.**

```
Input:
3
cccoog
c3o2g1
cccoog
c3o3g1
abc
abc

Output:
YES
NO
NO
```

`cccoog` has 3 runs: `ccc`, `oo` and `g`. So the right code is `c3o2g1`, and the first answer is YES. The second code says 3 oil wagons, but the train has 2. The third code `abc` leaves out every count. A run of 1 wagon is still written with its count, so the right code for `abc` is `a1b1c1`.

## Understand The Problem

**Reading the statement.** This is problem B2 of a practice set, so the idea is short. The danger is in the details of the format. Let's put the statement into our own words first.

A train is a string `s` of letters. A **run** is a longest block of neighbouring equal letters. "Longest" matters: in `aaab` the run is `aaa`, never `aa` followed by another `a`. The yard master walks the train from the engine to the end. For each run he writes its letter and then its length as a normal number. The clerk gives us her own string `c`. We must say whether her string is **exactly** what the yard master would write.

The phrases that decide the answer:

- **"longest blocks".** So 2 neighbouring groups in the right code never have the same letter. `a1a2` describes 3 wagons of type `a`, but the yard master writes `a3`. So `a1a2` is a NO.
- **"its length in decimal, with no leading zeros".** 3 wagons are written `3`, not `03` and not `003`. And a length is always at least 1, so a group like `b0` never appears in a right code.
- **"12 coal wagons are written `c12`".** A length can have several digits. 101 wagons are `c101`, 3 characters for the count.
- **"exactly".** Not "describes the same wagons". `a03`, `a1a2` and `a3b0` all describe the train `aaa` if you read them loosely. None of them is the right code.
- **"the sum of `|s|` is at most 2 · 10^5, and so is the sum of `|c|`".** Many trains in 1 file, but few letters in total. We can afford 1 pass over each string.

Now the questions about the output. We print `t` lines, 1 word each: YES or NO, in any letter case, as in problem `yes-in-any-case` of the reading chapter. The checker compares words without looking at upper and lower case. It does not forgive a dot or an extra word.

What can `c` look like? Any string of lowercase letters and digits. It can start with a digit (`1z`), end with a letter (`z5z`), have a count of 25 digits, or be only digits (`12`). The statement does not promise that `c` is "almost right". Our method must give NO for all of these without crashing.

> **Note:** When a statement says "check whether X is exactly the Y of Z", stop and ask: how many Y can Z have? If the answer is 1, the whole problem is "build Y and compare". The format rules stop being rules you must check one by one.

## Coming Up With The Solution

> **Note:** Set B, problem B2. Suggested time: 10 minutes. If you are still stuck when that time runs out, move on and come back after the set; read the hints only when you upsolve.

We start with small examples by hand. Each 1 is chosen to show 1 trap.

**Example 1:** `s = aaaaaaaaaaaa` (12 wagons), `c = a12` → YES.

**Why this example?** It is the only kind of example where the count has 2 digits. All 3 samples use counts from 1 to 8, so a program that writes the count as 1 character passes them all. Here the right code is the letter `a`, then the 2 characters `1` and `2`. The code has 3 characters, not 2.

**Example 2:** `s = aaa`, and 3 codes: `a1a2`, `a03`, `a3b0`. All 3 → NO.

**Why this example?** Each of these codes, read loosely, gives back exactly `aaa`. `a1a2` gives `a` + `aa`. `a03` gives 3 wagons, since `03` is the number 3. `a3b0` gives `aaa` and then 0 wagons of type `b`. A program that "reads the code and writes out the wagons" says YES to all 3. But the yard master writes only `a3`, so all 3 are NO.

**Example 3:** `s = abba`, `c = a1b2a1` → YES.

**Why this example?** The letter `a` appears in 2 groups. That is allowed, because the 2 groups are not neighbours: `bb` stands between them. The rule is "neighbouring groups have different letters", not "every letter appears 1 time". A program that rejects a repeated letter anywhere in `c` gets this one wrong.

Edge cases, before any code:

- A run of length 1: still written with its count, `b1`.
- Runs of length 9, 10, 99, 100: where the number of digits changes.
- A count with a leading zero: `a03`, `b01`.
- A group with count 0: `b0`, anywhere in `c`.
- A run split in 2 groups: `a1a2`, `a2a1`.
- A code with a missing count: `abc`, `z5z`. A code that starts with a digit: `1z`. Only digits: `12`.
- A count with very many digits: `c99999999999999999999`. It must not crash the program.

### Brute force

The first idea most people have: read `c`, check that it follows the format, and see whether it describes `s`.

```
read c group by group:
    a group is 1 letter, then 1 or more digits
    the digits must not start with 0
    the letter must differ from the letter of the group before
    the number must match the length of the next run of s
answer YES if every group passed and all of s was used
```

This is correct when all 4 rules are there. Our `brute.py` does exactly this, with a regular expression for "a letter, then a number from 1 up without a leading zero", a check of neighbouring letters, and a final comparison. It runs in `O(|s| + |c|)`, so it is not even slow.

The problem is not speed. The problem is that it has 4 separate rules, and each forgotten rule is a WA. In a live contest, with the timer running, you will write 3 of them and forget the 4th. Here are the realistic versions.

**Wrong turn 1: expand the code and compare.** Read each group as "letter, then digits", write out that many letters, and compare the result with `s`. It passes every sample. **But this gives the wrong answer!** On `aaa` with `a1a2` it writes `a` + `aa` = `aaa` and prints YES. Same for `a03` and for `a3b0`. The program answers the question "do these wagons match?", while the statement asks "is this the right code?". Those are different questions.

**Wrong turn 2: check everything except leading zeros.** A careful contestant adds "neighbouring letters differ" and "count is not 0". Then the count is read with `stoll` in C++ or `Long.parseLong` in Java. Both read `03` as 3 without a word of complaint. `a03` for `aaa` gets YES.

**Wrong turn 3: overflow while reading a count.** If you parse every count into a `long long`, a count of 25 nines overflows. In Java `Long.parseLong` throws an exception, which is a runtime error. In C++ `stoll` throws too, and a plain `x = x * 10 + d` loop wraps around to some random number. You have to add "if the count has too many digits, answer NO" by hand.

So the brute force is correct, but it is a field of mines. Is there a way to check all 4 rules without writing any of them?

### Optimal

**Observation: the right code is unique.** The runs of `s` are fixed: each run is a longest block, so there is only 1 way to cut `s` into runs. For each run, its letter is fixed, and its length is 1 fixed number. A number from 1 up has exactly 1 decimal form without leading zeros. So the whole code is 1 fixed string. Let's call it `code(s)`.

Take `aabbba` as a check. A run must be a longest block, so the first run cannot stop after 1 `a`: the next letter is also `a`. It cannot go past index 1 either: index 2 is a `b`. So the first run is `aa`, the next is `bbb`, the last is `a`, and the code is `a2b3a1`. At no point was there a choice. That is what "unique" means here, and it is the whole reason the method works.

Then the answer is simply:

```
answer YES  if and only if  c == code(s)
```

Why does this check every rule for free? Look at what each bad code does against `code(s)`:

- A split run, like `a1a2`: `code(s)` never has 2 neighbouring groups with the same letter, so `a1a2` differs from it.
- A leading zero, like `a03`: `code(s)` writes `3`, so `a03` differs at the character after `a`.
- A group with count 0: `code(s)` never writes a 0 count, because every run has at least 1 wagon.
- A missing count, a count before its letter, a stray digit: `code(s)` never looks like that.
- A huge count: we never turn `c` into a number. We only compare characters, so nothing can overflow.

Building `code(s)` is 1 walk over `s`:

```
code = ""
i = 0
while i < n:
    j = i
    while j < n and s[j] == s[i]: j += 1     # s[i..j-1] is 1 run
    code += s[i] + to_string(j - i)
    i = j
answer = (code == c)
```

The inner loop moves `j` forward, and the outer loop jumps `i` to `j`. So every index of `s` is visited 1 time: `O(|s|)`. The comparison is `O(|c|)` at most. Over all trains this is `O(sum of |s| + sum of |c|)`, about 4 · 10^5 steps.

Let's run it on the samples.

- `cccoog`: runs `ccc` (3), `oo` (2), `g` (1). `code = c3o2g1`. Equal to `c3o2g1`: YES. Not equal to `c3o3g1`: NO.
- `abc`: runs `a`, `b`, `c`, each of length 1. `code = a1b1c1`, which is not `abc`: NO.
- `abba`: runs `a`, `bb`, `a`. `code = a1b2a1`: equal to the clerk's code in sample 3, so YES. `a1b2a` is shorter by 1 character: NO.

Now the 1 thing that can still go wrong inside this method: **writing the length.**

**C++ details.** Write `code += to_string(j - i);`. The tempting short form `code += char('0' + (j - i));` gives the right digit only for lengths 1 to 9. For 10 it gives `:`, for 12 it gives `<`. Every sample still passes, because no sample has a run longer than 8. This is the wrong solution that passes all samples, and it fails on the first hidden test with a long run. Read the input with `cin >> s >> c` after `ios::sync_with_stdio(false)`.

**Java details.** `StringBuilder.append(int)` writes the full number, so `code.append(s.charAt(i)).append(j - i)` is right. Careful with `append(char)` and `append(int)`: `append((char) ('0' + len))` is the same 1-character bug as in C++. Compare with `code.toString().equals(c)`, never with `==`, which compares 2 object references and gives false for 2 equal strings built separately.

**Python details.** `str(j - i)` writes the full number. Building a list of parts and calling `"".join(parts)` once is linear. Adding strings with `+=` in a loop is usually fine in CPython too, but the list is the safe habit.

> **Note:** "Build the unique answer and compare" is a tool you will use again. Checking a sorted order, a canonical form of a fraction, a time written as `hh:mm`: when the right form is unique, compare against it instead of checking the rules one at a time.

## Writing The Solution

A checklist from the statement, before typing:

- Does every run, also a run of 1 wagon, get its letter and its count?
- Is the count written with all its digits (`to_string`, `append(int)`, `str`)?
- Is the comparison between whole strings, with nothing read from `c` as a number?
- Is every answer exactly `YES` or `NO`, 1 per line, with nothing else on the line?

[[code-tabs]]

The C version writes each count with `sprintf` into a buffer of `2 · |s|` characters: a run of length `k` takes 1 letter and at most `k` digits, so the code is never longer than twice the train. The JavaScript version keeps the parts in an array and joins them once. In every version the code of `s` is rebuilt for each train, so nothing has to be reset between test cases.

## Testing / Reflection

Let's watch the Python code on sample 1: `cccoog` with 2 different codes, then `abc`.

[[visual:wagon-code-dry-run]]

For the first train the walk finds `ccc` from index 0 to 2, then `oo` from 3 to 4, then `g` at index 5. The parts are `c3`, `o2` and `g1`, and the built code `c3o2g1` equals the clerk's code: YES. The second train is the same list, so the same parts are built, but the clerk wrote `c3o3g1`: NO. For `abc` every run has length 1, the code is `a1b1c1`, and the clerk wrote `abc`: NO.

First, run the 3 samples. Then a few hand tests aimed at the traps:

- `aaaaaaaaaaaa` with `a12`: YES. The 1-character-count bug says NO.
- `aaa` with `a1a2`, `a03`, `a3b0`: all NO. The "expand and compare" idea says YES to all 3.
- `abc` with `a1b1c99999999999999999999`: NO, and no crash.

Then the stress test: the brute force against our solution on many short trains over the letters `a` and `b`, where the generator makes the right code and then sometimes breaks it in 1 way: splits a run, adds a leading zero, adds a 0 group, changes a count or a letter, drops a count, or reverses the order.

```
for i in $(seq 1 300); do
  echo "$i 30 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

Both programs agree on every seed, and both YES and NO come up often. That matters: a stress test where every answer is NO would prove nothing.

**Making your own tests fast in a contest.** You do not need a generator to catch the traps of this problem. Before submitting, type 4 lines by hand: a run of 12 letters with its right code, `aaa` with `a1a2`, `aaa` with `a03`, and `aaa` with `a3b0`. The expected answers are YES, NO, NO and NO. That takes 1 minute, and it catches all 3 wrong solutions of this problem. A good habit: for every rule in the statement, write 1 test that breaks only that rule.

For time, the worst case is a code of 2 · 10^5 characters: for example 1 train of 10^5 alternating wagons, where every run has length 1 and the code is twice as long as the train. Our C++ solution takes about 0.01 seconds on it, and the Python solution about 0.1 seconds.

**Time complexity:** O(|s| + |c|) per train, O(sum of `|s|` + sum of `|c|`) over all trains.

**Space complexity:** O(|s|) for the built code.

Interesting observations:

- **Unique form means 1 comparison.** If the right output is unique, build it and compare. All the format rules are checked at once.
- **Do not turn input text into numbers when you do not need numbers.** Reading `c` as numbers brings leading zeros, overflow and exceptions. Comparing characters brings none of them.
- **Samples with small counts hide the digit bug.** When a count can reach 10, test 10 yourself.

Common mistakes:

- Writing the count as `'0' + len`: right up to 9, wrong from 10.
- Expanding `c` and comparing wagons: accepts `a1a2`, `a03` and `a3b0`.
- Parsing counts with `stoll` or `Long.parseLong`: accepts leading zeros, and crashes on a count of 25 digits.
- Comparing Java strings with `==`.
- Forgetting the count of a run of length 1.

Related problems in this set: `odd-even-stairs` (problem B1) and `one-change-distinct` (problem B3), the next problem of the set.

Interview follow-ups:

- **What if a run of length 1 is written as the bare letter, like `bo2k2e2per`?** The code is still unique, so the same method works: build it with that rule and compare.
- **What if we must also print the first position where `c` goes wrong?** Walk `code(s)` and `c` together and print the first index where they differ, or the shorter length if 1 is a prefix of the other.
- **What if `s` is not given, only `c`, and we must say whether `c` is the right code of some train?** Then there is nothing to build. We must check the 4 rules directly, and the brute force above becomes the solution.
- **What if `c` may use leading zeros, and only the wagons matter?** Then the statement asks the loose question, and the "expand and compare" idea becomes right, as long as it rejects a count that is too big before it writes out any wagons.

The penalty trap for this problem in a live contest: the 1-character count. Every sample has counts up to 8, so the program goes green on the samples and gets WA on pretest 2. Before you submit, type 1 test with a run of 10 or more.

**When the right answer is unique, build it and compare: let the comparison check every rule of the format for you.**
