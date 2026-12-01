## Problem

**Strike out exactly `k` digits of the code `s`, without moving the others, so that the digits left make the smallest number. Print it without leading zeros, and `0` if nothing is left. Do it in one pass with a stack of kept digits.**

```text
Input       Output
2           217
52817 2     20
3020 1
```

From `52817` we strike `5` and `8`: `217`. From `3020` we strike `3`: the digits left are `020`, which is the number `20`.

## Understand The Problem

Let's not jump to code. This problem looks like it is about numbers, but it is really about **digits in order**. We never add or multiply anything. We only decide which digits stay. And the decision has a strong rule hidden in it: a digit near the front matters more than all the digits after it put together.

> **Note:** In an interview, ask three questions about a "remove digits" problem: "exactly `k`, or at most `k`?", "may I reorder?", and "what about leading zeros and an empty result?". Here it is exactly `k`, no reordering, leading zeros are dropped, and an empty result is `0`.

Let's break the statement into its **key parts**:

- We strike **exactly `k`** digits. Not fewer.
- The other digits **keep their order**. We pick a subsequence; we do not sort.
- The digits left are read as a **number**, so leading zeros do not count.
- We want the **smallest** such number.
- If nothing is left, or only zeros, we print **`0`**.
- There are many coupons, and their lengths add up to at most `2 · 10^5`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string smallestAfterStrike(const string& s, int k) {
    // a stack of kept digits
    // for each digit: strike bigger kept digits before it while strikes are left
    // strikes still left at the end: take them from the tail
    // drop leading zeros; empty means "0"
}
```

We don't know every line yet. But we know it reads the digits once, it returns a string, and the answer can be up to `2 · 10^5` digits long, far too long for any integer type.

### Questions about the input

- Can `k` be `0`? **Yes.** Then the answer is `s` itself.
- Can `k` be equal to the length of `s`? **Yes.** Then nothing is left: `0`.
- Can `s` contain zeros? **Yes**, anywhere except at the very front (unless `s` is just `0`).
- How long can `s` be? **Up to `2 · 10^5` digits.** So the answer must stay a string.

### Questions about the answer

- How many digits are left? **Always `n - k`**, where `n` is the length of `s`.
- Can the answer have leading zeros? **No.** We drop them when we print.
- Can two different choices give the same number? **Yes.** In `1223` with `k = 1`, striking either `2` gives `123`. We print the number, so it does not matter which.

### Comparing two candidates

Every choice leaves **the same number of digits**, `n - k`. That makes comparing easy. Two digit strings of the same length compare like words in a dictionary: look at the first place where they differ, and the smaller digit there wins. This holds even with leading zeros. `0200` and `0310` are both 4 digits; at the second place `2 < 3`, so `0200` is smaller, and indeed `200 < 310`.

> **Note:** Because all candidates have the same length, "smallest number" is the same as "smallest string, digit by digit". So we can forget about values and think only about making each digit, from the left, as small as possible.

### Why not sort?

If we could reorder the digits, we would sort them and be done: the smallest digits first. But the order is fixed. A small digit far to the right cannot jump to the front on its own. It can only move left when **every** digit in front of it is struck. So each strike is a trade: we pay one strike, and the digits behind the struck one all move one place forward. A good strike is one where a smaller digit moves into a more important place. That is the whole game, and it is why we will keep looking at a digit and the digit right after it.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 52817, k = 2   ->   217
```

**Why this example?** The strikes are not at the front and not at the end. We strike `5`, because the `2` after it is smaller, and we strike `8`, because the `1` after it is smaller. The digits `2`, `1`, `7` are kept. Notice that the result `217` itself goes down (`2` then `1`): after the strikes are used up, we keep whatever comes.

```text
s = 12345, k = 2   ->   123
```

**Why this example?** The digits never go down, so no digit has a smaller one right after it. Every strike must come from the **end**: the last digits are the biggest. A method that only strikes "a digit before a smaller digit" never strikes here, and wrongly prints `12345`.

```text
s = 3020, k = 1    ->   20
```

**Why this example?** Striking `3` lets the `0` come to the front. The digits left are `020`, and the number is `20`. This is where leading zeros appear, and a program that prints the string as it is would say `020`.

And two tiny ones: `999` with `k = 3` leaves nothing, so `0`. And `100` with `k = 1` strikes `1` and leaves `00`, which is also `0`.

Some observations:

- The **first** kept digit matters most. A smaller first digit wins, whatever comes after.
- If a digit is **bigger than the digit right after it**, striking it makes the number smaller: the smaller digit moves one place to the left.
- If the digits never go down, the best strike is the **last** digit.
- Equal digits next to each other do not matter: striking either one gives the same string.

### Brute force

The truest brute force tries every set of `k` digits to strike, and keeps the smallest result. That is `C(n, k)` choices, which is fine for `n = 15` and hopeless for anything big. We use it only to check small tests.

A smarter slow idea follows the observations. Strike **one** digit at a time, `k` times. Each time, scan from the start for the first digit that is bigger than the digit right after it, and strike it. If there is no such digit, strike the last digit.

```python
d = list(s)
for _ in range(k):
    i = 0
    while i + 1 < len(d) and d[i] <= d[i + 1]:
        i += 1
    del d[i]
```

**Why is one such strike the best single strike?** Let `i` be the first place where the digits go down, `s[i] > s[i + 1]` (or the last place, if they never go down). Compare striking `i` with striking some other `j`.

- If `j < i`: up to `i` the digits never go down, so striking `j` shifts the bigger-or-equal digits `s[j + 1..i]` left, while striking `i` keeps `s[j..i - 1]`, which are smaller or equal place by place. After place `i`, both strings are the same. So striking `i` is never worse.
- If `j > i`: both strings agree before place `i`. At place `i`, striking `i` puts `s[i + 1]` there, while striking `j` keeps `s[i]`. Since `s[i + 1] < s[i]`, striking `i` is strictly better.

And doing the best single strike `k` times gives the best result for `k` strikes. (The stack proof below shows it.) So this slow method is correct.

But it is slow. Each strike scans from the start. Take `s = 111...1 999...9 000...0` with `10^5` ones, `5 · 10^4` nines, `5 · 10^4` zeros, and `k = 5 · 10^4`. Every round walks past all the ones and the nines to find the last `9` before the zeros. That is about `5 · 10^4 · 1.5 · 10^5 = 7.5 · 10^9` steps. Far too many.

### Optimal

The slow method rescans the same digits again and again. Look at what it scans: the digits before the first "go down" place **never go down**. That is exactly what a stack can hold.

Keep a stack of the digits we keep so far. Read the digits of `s` one by one. For each new digit `c`:

- While strikes are left, and the top of the stack is **bigger** than `c`, pop the top (strike it) and use one strike.
- Then push `c`.

At the end, if strikes are still left, strike them from the **end** of the stack. Then drop leading zeros, and print `0` if nothing is left.

```python
stack = []
for c in s:
    while k > 0 and stack and stack[-1] > c:
        stack.pop()
        k -= 1
    stack.append(c)
if k > 0:
    del stack[len(stack) - k:]
res = "".join(stack).lstrip("0")
```

**Why is it the same as the slow method?** At any moment, the "current string" is the stack followed by the digits not read yet. While strikes are left, the stack never goes down from bottom to top: every push came after popping all bigger digits. So in the current string, the first place where digits go down is **at the top of the stack**, if the top is bigger than the next digit `c`. Popping the top is exactly the slow method's next strike, done without the scan. If the top is not bigger, the first "go down" place is further right, so we push `c` and look at the next digit. When all digits are read and strikes are left, the current string never goes down, and the slow method would strike the last digit, again and again: that is the tail cut. So the stack makes the same strikes, in the same order, as the slow method.

Let's run it by hand on `52817` with `k = 2`.

```text
digit  what happens                             k  stack
5      push                                     2  5
2      5 > 2: strike 5                          1  (empty)
       push                                     1  2
8      2 is not > 8: push                       1  2 8
1      8 > 1: strike 8                          0  2
       k is 0: stop striking, push              0  2 1
7      k is 0: push                             0  2 1 7
end    k is 0: no tail cut                      0  2 1 7  ->  217
```

Two things to notice. When `1` comes, the top after striking `8` is `2`, which is also bigger than `1`. We would love to strike it too, but no strikes are left. And because of that, the final stack `2 1 7` goes down. The promise "the stack never goes down" only holds **while strikes are left**. That is fine: the tail cut happens only when strikes are left, and then the promise holds.

And on `3020` with `k = 1`:

```text
digit  what happens                             k  stack
3      push                                     1  3
0      3 > 0: strike 3                          0  (empty)
       push                                     0  0
2      push                                     0  0 2
0      k is 0: push                             0  0 2 0
end    drop leading zeros: 020 -> 20            0  ->  20
```

The zero at the front of the stack is a real kept digit. It makes the number small, which is why striking `3` was right. We only drop it when we print.

> **Note:** Leading zeros are not a bug to avoid; they are good news. A `0` at the front means the number has fewer digits. The algorithm should happily keep them, and the printing step should drop them.

**Why not strike more cleverly at the end?** When the input ends with strikes left, the stack never goes down, so its biggest digits are at the end. Striking any digit that is not at the end would move a bigger-or-equal digit to the left. So the last `k` digits are the right ones.

#### A wrong turn: strike the biggest digits

The first idea many people have: "to make a number small, remove its big digits". Strike all `9`s, then `8`s, and so on, until `k` strikes are used. On `52817` with `k = 2`, this strikes `8` and `7` and leaves `521`. But striking `5` and `8` leaves `217`, which is much smaller. The `5` is not the biggest digit, but it stands in the most important place. **Lesson: a digit's place matters more than its value. Always ask what moves into the front place after a strike.**

#### A wrong turn: forgetting the tail

Some solutions stop after the loop:

```python
for c in s:
    while k > 0 and stack and stack[-1] > c:
        stack.pop()
        k -= 1
    stack.append(c)
```

On `12345` with `k = 2`, nothing is ever popped, and the program prints `12345`. But we **must** strike exactly two digits, and the best two are the last two. **Lesson: when a loop uses a budget, check what happens if the budget is not used up at the end.**

#### A wrong turn: printing the stack as it is

The stack part is right, but the result is printed directly. `3020` with `k = 1` prints `020`, and `999` with `k = 3` prints an empty line. **Lesson: the stack works with digit strings; the statement asks for a number. Convert at the very end: drop leading zeros, and turn an empty string into `0`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the `while` loop check `k > 0` first? Yes: no strikes without budget.
- Is the pop condition "top **bigger** than `c`"? Yes. (Popping equal digits would also be fine; see below.)
- Do we push every digit after the pops? Yes.
- Do we cut the last `k` digits if strikes are left? Yes.
- Do we drop leading zeros only when printing? Yes.
- Is an empty result printed as `0`? Yes.

In C++ a `string` works as the stack: `push_back`, `pop_back` and `back`. In Java and C the stack is a `char` array with a `top` index, and the tail cut is just `top -= k`. In Python a list of characters is joined at the end; building the answer with `+` in a loop would copy the string again and again.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each strike pops a bigger digit, each digit is pushed, and the zeros at the front are dropped only when we print.

[[visual:coupon-strike-dry-run]]

### What is the time complexity?

Each digit is pushed once and popped at most once. The tail cut removes at most `k` digits in one step, and dropping the leading zeros reads the stack once. So the time complexity is `O(n)` per coupon and `O(N)` in all, where `N ≤ 2 · 10^5` is the total length. On the anti test above, that is about `2 · 10^5` pushes and `5 · 10^4` pops, against `7.5 · 10^9` steps for the one-strike-at-a-time scan.

### What is the space complexity?

The stack holds at most `n` digits: `O(n)`.

### Interesting observations

- The answer always has `n - k` digits **before** the leading zeros are dropped. Count the strikes: `k` pops and tail cuts in all.
- Popping on "top `>=` c" gives the same answer as "top `>` c". Striking one of two equal neighbours leaves the same string, so it does not matter which one goes.
- Once `k` reaches `0`, the rest of `s` is copied as it is. Everything interesting happens while strikes are left.
- If `s` never goes down, the answer is just the first `n - k` digits.

### Common mistakes

- Striking the biggest digits instead of the digits before a smaller digit.
- Forgetting the tail cut when the digits never go down.
- Printing leading zeros, or an empty line instead of `0`.
- Popping without checking `k > 0` first: the program strikes more than `k` digits, and `52817` with `k = 2` becomes `17`.
- Converting the answer to an integer type: it can have `2 · 10^5` digits.
- Building the answer by repeated string concatenation in a loop: `O(n^2)` copying in some languages.

### Edge cases our tests check

`k = 0`, `k = n`, `k = n - 1`, digits that never go down (all strikes from the tail), digits that never go up (all strikes at the front), many zeros (leading zeros after the strikes), a single digit `0`, all digits equal, codes made of only `1`, `2`, `3`, `10^4` short coupons in one input, and one long code built to make the one-strike-at-a-time scan run out of time.

### A longer hand run

Take `s = 4205123` with `k = 3`.

```text
digit  what happens                             k  stack
4      push                                     3  4
2      4 > 2: strike 4, push                    2  2
0      2 > 0: strike 2, push                    1  0
5      push                                     1  0 5
1      5 > 1: strike 5, push                    0  0 1
2      push                                     0  0 1 2
3      push                                     0  0 1 2 3
end    no strikes left; drop the leading 0      0  ->  123
```

Three strikes, all used before the end. The kept `0` went to the front, so a 7-digit code became a 3-digit number. The brute force over all `C(7, 3) = 35` choices agrees: `123` is the smallest.

### Why is the slow idea so slow?

The slow method is correct, and on random codes it is not even that slow: the first "go down" place is usually near the start. The anti test is built so that it is always far away. A long run of `1`s never goes down, and a run of `9`s never goes down either. The only "go down" place is between the last `9` and the first `0`, so every round scans almost the whole code. Each round strikes one `9`, and the next round scans again from the start. The stack walks past the `1`s and the `9`s **once**, and then the zeros pop the `9`s one by one. The total work of the stack is the number of pushes plus the number of pops, and neither can be more than the length of the code. That is the amortized counting from the lesson, and it is the reason the anti test that breaks the slow method costs the stack almost nothing.

> **Note:** "Correct but slow" ideas often scan from the beginning each time. When you see a scan that restarts, ask what part of the scan was already known. Here the scanned part never goes down, and a stack is the natural place to keep a part that never goes down.

### Testing it yourself: a stress test

Make random codes of length 1 to 10 with digits from only `0`, `1`, `2` (so equal digits and zeros are common), with random `k` from `0` to `n`. Compare the stack program with the brute force over all choices. The three wrong turns above fail within a few dozen codes. Large random codes are good for timing, but they almost never have the long non-decreasing runs that expose the slow method.

### Why does the first digit decide so much?

Take two candidates with the same number of digits, say `2999` and `3000`. The first is smaller even though its other digits are all bigger. The first place is worth `1000`, and all the later places together are worth at most `999`. So a smaller digit in an earlier place beats anything that happens later. This is why the stack is happy to strike a big digit near the front even when it means keeping big digits further back: the front place always wins the argument.

It also explains the order of work. The stack fixes the digits **from the left**. A digit that stays on the stack below the top is safe as long as strikes may still be used on the top, because popping it would mean striking a smaller-or-equal digit in front of a bigger-or-equal one, which never helps.

### In each language

- **C++**: `std::string` is a fine stack. `st.resize(st.size() - k)` is the tail cut. Find the first non-zero with a loop and return `substr`.
- **Java**: a `char[]` and an `int top`. `new String(st, first, top - first + 1)` builds the answer once. Do not use `+=` on a `String` inside the loop.
- **Python**: a list of one-character strings, `"".join(...)` once, `lstrip("0")` for the zeros. Reading all input with `split()` is fast enough for `2 · 10^5` digits.
- **C**: two `char` arrays, one for the input and one for the stack, and `puts` for the answer. Remember the `'\0'` at the end.
- **JavaScript**: an array as the stack, `st.length -= k` for the tail cut, and `join("")` at the end.

### How the tests were built

The generator makes codes of several shapes: random digits; digits that never go down (all strikes are tail cuts); digits that never go up (all strikes at the front); codes full of zeros (leading zeros after the strikes); `k` equal to `n` or `n - 1`; and codes with only the digits `1`, `2`, `3`. Two literal tests are aimed at single wrong turns: `12345 2` for the missing tail cut, and `3020 1` for the leading zeros. The anti tests are the `1...9...0...` codes from above, sized so that the one-at-a-time scan needs billions of steps.

### Check yourself

Work these out on paper with the stack before you look at the answers.

- `10` with `k = 1`. The `0` pops the `1`, the stack is `0`, and the answer is `0`. A strike can turn a two-digit number into zero.
- `112` with `k = 1`. Nothing ever goes down, so the loop strikes nothing, and the tail cut removes the `2`: `11`.
- `9081` with `k = 2`. The `0` pops the `9`. The `8` is pushed. The `1` pops the `8`, and the budget is gone. The stack is `0 1`, and the answer is `1`.
- `2222` with `k = 2`. Equal digits never pop each other with `>`, so the tail cut removes two of them: `22`. With `>=` the loop would pop two of them instead. Same answer, as promised.

If one of these surprised you, run the hand table again for that code. Each one tests one line of the program: the zero at the front, the tail cut, the budget running out in the middle, and the tie rule.

### Interview follow-ups

- "Make the **largest** number instead." Flip the comparison: pop while the top is **smaller** than `c`. Leading zeros cannot appear at the front unless every digit left is `0`.
- "Keep exactly `m` digits." That is the same problem with `k = n - m`.
- "The result may not start with `0`." Then the first kept digit must be the smallest **non-zero** digit among the first `k + 1` digits, and the rest is the same stack idea on what follows. Try it.
- "Strike **at most** `k` digits." The answer does not change. Striking the last digit of any number never makes it bigger (it is the number divided by 10, rounded down), so using every strike is never worse than stopping early.

**Reflection links a new idea to an old one: in the lesson the stack waited for the next greater element and popped when it came; here a smaller digit arrives and pops the bigger ones before it, because each pop is the best single strike. The same "pop what the new element beats" loop, with a budget on the pops, turns a slow greedy into one pass.**
