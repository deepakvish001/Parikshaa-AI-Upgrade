## Problem

**For each token number `n` (up to `10^18`), print the smallest number bigger than `n` that uses exactly the same digits, or `-1` if there is none. Write it with your own `nextPerm(d)`: find the pivot, swap it with the smallest bigger digit to its right, and reverse the tail.**

```text
Input        Output
4            2134
1432         -1
4321         151
115          13245
12543
```

The digits of 1432 can make 24 numbers; the smallest one above 1432 is 2134. The digits of 4321 are already in the biggest order, so nothing is bigger: `-1`. For 115 the next is 151, and for 12543 it is 13245.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question is "what if there is no bigger number?" (here: print `-1`), and the second is "how big can `n` be?" (here: `10^18`, so 64-bit). The third, often forgotten: "can digits repeat?" Yes, and that changes two comparisons in the code.

Let's break the statement into its **key parts**:

- We rearrange the **digits** of `n`, keeping how many times each digit appears.
- We want a number **strictly bigger** than `n`, and among those the **smallest**.
- If no arrangement is bigger, the answer is `-1`.
- The answer has the **same number of digits**, so comparing numbers is the same as comparing digit strings in dictionary order.
- Up to `10^4` numbers, each up to 19 digits.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
bool nextPerm(string& d) {
    // 1. pivot p: first digit from the right with d[p] < d[p + 1]; none -> return false
    // 2. partner q: the rightmost digit bigger than d[p]
    // 3. swap d[p] and d[q], then reverse d[p + 1 ..]
}

long long nextBigger(long long n) {
    // digits of n -> nextPerm -> back to a number, or -1
}
```

The promise of `nextPerm`: "**turn `d` into the next arrangement in dictionary order, or say that there is none.**" Because the answer has as many digits as `n`, "the next arrangement of the digit string" and "the smallest bigger number with the same digits" are the same thing.

### Questions about the input

- Can `n` have one digit? **Yes.** Then the answer is `-1`.
- Can digits repeat? **Yes**, like `115` or `1000000000000000000`.
- Can `n` contain zeros? **Yes.** But it never starts with 0.
- How big is `n`? **Up to `10^18`**: it needs a 64-bit integer.
- How many numbers? **Up to `10^4`.**

### Questions about the output

- Can the answer be bigger than `10^18`? **No.** `10^18` itself has answer `-1`, and every other `n` has at most 18 digits, so its answer does too.
- Can the answer have a leading zero? **No.** A bigger number with the same length starts with a digit at least as big as `n`'s first digit.
- Does it fit in an `int`? **No.** `2147483647` already has the answer `2147483674`.
- One line per number? **Yes.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, find the answer by hand, then ask what rule we followed.

```text
1432  ->  2134
```

**Why this example?** It is the first sample, and it shows all three steps. The tail `432` is already as big as it can be (it goes down), so we cannot make the number bigger by changing only the tail. We must change the `1`. Into what? The smallest digit of the tail that is bigger than 1, which is 2. Then the rest, `1 3 4`, should be as small as possible: `134`. Answer `2134`.

```text
4321  ->  -1
```

**Why this example?** Its digits go **down** all the way from left to right. That is the biggest arrangement of these digits, so there is nothing bigger. The program must notice this and print `-1`, not some other number.

```text
115  ->  151,   1221  ->  2112
```

**Why this example?** Repeated digits. In `115`, the two 1s are equal: swapping them would not change the number, so it would not be "bigger". In `1221`, the pivot is the first 1 and the tail is `2 2 1`; there are two 2s that could be the partner and one 1 that must **not** be. Equal digits are where the comparisons `>=` and `<=` matter.

Some observations:

- Read the digits from the **right**. As long as each digit is at least as big as the one to its right, the part we have read is in **non-increasing** order: it is the **biggest** possible arrangement of those digits.
- So the last digits cannot be rearranged into something bigger by themselves. The first place, from the right, where the number **can** grow is the first digit that is **smaller** than the digit right after it. Call it the **pivot**.
- Changing a digit further left than the pivot would also make the number bigger, but by much more. Changing the digit as far **right** as possible makes the smallest increase.
- If there is **no** pivot, the whole number is non-increasing: the biggest arrangement. Answer `-1`.

### Brute force

The most direct idea: count up from `n + 1`, and for each number check whether its sorted digits equal the sorted digits of `n`. Stop at the first match, or at the next power of ten (then there is none).

```python
key = sorted(str(n))
m = n + 1
while m < 10 ** len(str(n)) and sorted(str(m)) != key:
    m += 1
answer = m if m < 10 ** len(str(n)) else -1
```

It is correct, and for small `n` it is fine. But how far can the answer be? For `n = 199999999999999999` (a 1 and seventeen 9s), the answer is `919999999999999999`, about `7.2 · 10^17` steps away. And for every `-1` answer we must walk all the way to the next power of ten. Even at a billion checks per second that is years. We need to **build** the answer, not search for it.

### Optimal

The observations give three steps. Let `d` be the digits of `n`, `d[0]` the leftmost.

**Step 1, the pivot.** Walk `p` from the second-to-last digit to the left while `d[p] >= d[p + 1]`. Where it stops, `d[p] < d[p + 1]`: that is the pivot. If `p` falls off the left end, there is no pivot.

```python
p = len(d) - 2
while p >= 0 and d[p] >= d[p + 1]:
    p -= 1
if p < 0:
    return False
```

**Step 2, the partner.** The digit at `p` must grow, but as little as possible: it must become the **smallest digit in the tail that is bigger than `d[p]`**. The tail `d[p + 1 ..]` is non-increasing, so its digits get smaller as we go right. So the smallest digit bigger than `d[p]` is the **rightmost** digit bigger than `d[p]`. Walk `q` from the right end to the left while `d[q] <= d[p]`.

```python
q = len(d) - 1
while d[q] <= d[p]:
    q -= 1
```

This loop always stops inside the tail, because `d[p + 1] > d[p]` is there.

**Step 3, swap and reverse.** Swap `d[p]` and `d[q]`. Now position `p` holds the right new digit, and the number is already bigger. Everything after `p` should now be as **small** as possible: its digits in increasing order. And here is the neat part: after the swap the tail is **still non-increasing** (we will see why below), so making it increasing is just a **reverse**.

```python
d[p], d[q] = d[q], d[p]
d[p + 1:] = reversed(d[p + 1:])
```

Why is the tail still non-increasing after the swap? Before the swap, every digit right of `q` is `<= d[p]` (that is why `q` stopped where it did), and every digit left of `q` in the tail is `>= d[q]`. We put the old `d[p]` at position `q`. It is smaller than `d[q]`, so it is `<=` everything to its left in the tail, and it is `>=` everything to its right. So the order is kept.

Why is the result the **smallest** number bigger than `n`? Any bigger number with these digits must differ from `n` first at some position. It cannot be right of `p`: the tail is already the biggest arrangement of its digits. If it is at `p`, the new digit at `p` must be bigger than `d[p]` and must come from the tail; the smallest choice is our partner, and then the smallest tail is the sorted one, which is what we built. If it is left of `p`, that number is bigger than ours, because ours keeps everything left of `p` unchanged. So ours is the smallest.

Here are the whole functions:

```python
def next_perm(d):
    p = len(d) - 2
    while p >= 0 and d[p] >= d[p + 1]:
        p -= 1
    if p < 0:
        return False
    q = len(d) - 1
    while d[q] <= d[p]:
        q -= 1
    d[p], d[q] = d[q], d[p]
    d[p + 1:] = reversed(d[p + 1:])
    return True


def next_bigger(n):
    d = list(str(n))
    if not next_perm(d):
        return -1
    return int("".join(d))
```

Let's run it by hand on the first sample.

```text
n = 1432    d = 1 4 3 2
  pivot:   p=2: 3 >= 2, go left;  p=1: 4 >= 3, go left;  p=0: 1 < 4, stop.  p = 0 (digit 1)
  partner: q=3: 2 > 1, stop.  q = 3 (digit 2)
  swap:    2 4 3 1
  reverse d[1..] = 4 3 1  ->  1 3 4
  result   2 1 3 4  = 2134

n = 4321    d = 4 3 2 1
  pivot:   3 >= 2... 4 >= 3: p becomes -1.  no pivot  ->  -1

n = 115     d = 1 1 5
  pivot:   p=1: 1 < 5, stop.  p = 1
  partner: q=2: 5 > 1, stop.  q = 2
  swap:    1 5 1,  reverse d[2..] = 1  ->  151

n = 12543   d = 1 2 5 4 3
  pivot:   p=3: 4 >= 3;  p=2: 5 >= 4;  p=1: 2 < 5, stop.  p = 1 (digit 2)
  partner: q=4: 3 > 2, stop.  q = 4 (digit 3)
  swap:    1 3 5 4 2,  reverse d[2..] = 5 4 2  ->  2 4 5
  result   1 3 2 4 5 = 13245
```

Now the steps of `1432` one more time, slowly:

1. Start at `p = 2`: is `3 >= 2`? Yes, the tail `3 2` goes down, keep going.
2. `p = 1`: is `4 >= 3`? Yes, the tail `4 3 2` goes down.
3. `p = 0`: is `1 >= 4`? No. The pivot is the `1`. The tail `4 3 2` is the biggest arrangement of `2 3 4`, so only the `1` can change.
4. From the right: `2 <= 1`? No, so `q = 3`. The digit 2 is the smallest tail digit above 1.
5. Swap: `2 4 3 1`. The tail `4 3 1` still goes down.
6. Reverse the tail: `1 3 4`. The number `2134` is the first one that starts with 2.

> **Note:** The tail reverse is the step people forget. Without it, `1432` becomes `2431`: bigger, and with the right digits, but not the **smallest** bigger one. After the swap the number already starts the right way; the reverse makes the rest as small as possible.

Let's check the equal-digit example `1221`, which needs both comparisons to be right:

```text
d = 1 2 2 1
  pivot:   p=2: 2 >= 1;  p=1: 2 >= 2 (equal, keep going);  p=0: 1 < 2, stop.  p = 0
  partner: q=3: 1 <= 1 (equal, keep going);  q=2: 2 > 1, stop.  q = 2
  swap:    2 2 1 1,  reverse d[1..] = 2 1 1  ->  1 1 2
  result   2 1 1 2 = 2112
```

Both equalities had to be stepped over. In the pivot scan, the pair `2 2` is not a place where the number can grow, so `>=` keeps going. In the partner scan, the last `1` is not bigger than the pivot `1`, so `<=` keeps going. With strict comparisons the code breaks on exactly these cases, as we will see.

Zeros need no special care, and it is worth seeing why. Take `120`: the pivot scan sees `2 >= 0`, then `1 < 2`, so the pivot is the `1`. The partner from the right: `0 <= 1`, skip; `2 > 1`, stop. Swap: `2 1 0`; reverse the tail `1 0` to `0 1`: `201`. Now `210`: `1 >= 0` and `2 >= 1`, no pivot, `-1`. And `100`: `0 >= 0`, `1 >= 0`, no pivot, `-1`. A zero can move into the tail, but it can never reach the front, because the front digit only ever grows.

The far-away case `199999999999999999` is easy for the three steps, though it is hopeless for counting up. The tail of seventeen 9s is non-increasing, so the pivot is the `1` at the front. The partner is the last 9. Swap: `9` then sixteen 9s and a `1`. Reverse the tail, which puts the `1` first: `919999999999999999`. Three short loops replace about `7.2 · 10^17` steps of counting.

There is also a **recursive** way to say the same thing, which fits this chapter well. Think of `next(d, i)` as "make the suffix `d[i..]` into its next arrangement, if it has one". The suffix `d[i..]` has a next arrangement if its own tail `d[i + 1..]` has one: then change only the tail and keep `d[i]`. If the tail has none (it is non-increasing), then `d[i]` itself must grow:

```python
def next_rec(d, i):
    if i == len(d) - 1:
        return False
    if next_rec(d, i + 1):
        return True
    if d[i] >= d[i + 1]:
        return False
    q = len(d) - 1
    while d[q] <= d[i]:
        q -= 1
    d[i], d[q] = d[q], d[i]
    d[i + 1:] = reversed(d[i + 1:])
    return True
```

The base case is a suffix of one digit, which never has a next arrangement. The leap of faith is the call on `i + 1`. When it fails, the tail is non-increasing, and `d[i]` is the pivot exactly when it is smaller than `d[i + 1]`. This is the same algorithm: the deepest frame that succeeds is the pivot. The loop version just finds that frame directly, scanning from the right, instead of going down and coming back up.

How does this connect to the rest of the chapter? It is exactly the **next permutation** step from the lesson, applied to digits instead of letters. And it walks the same list that the arrangements problem prints in dictionary order: starting from the sorted digits and calling `nextPerm` again and again visits every distinct arrangement once, with repeats handled by the same `>=` and `<=`.

Here is what repeated calls look like on the digits `1 2 2 3`, starting from the sorted order. Each arrow is one call of `nextPerm`; the pivot of each step is the digit that changes first from the left:

```text
1223 -> 1232 -> 1322 -> 2123 -> 2132 -> 2213 -> 2231 -> 2312 -> 2321 -> 3122 -> 3212 -> 3221 -> (false)
```

That is 12 numbers, exactly `4! / 2! = 12`, each once, in increasing order, and the last call says "no more". So the answer for `n = 2231` is the next in this list, `2312`, and the answer for `3221` is `-1`. Notice the step `1322 -> 2123`: the pivot is the front `1`, the tail `3 2 2` is reversed to `2 2 3` after the swap, a big jump that counting up would take 801 steps to make.

Now some wrong turns worth seeing.

**Wrong turn 1: print the wrapped number instead of `-1`.** C++'s `next_permutation` returns `false` at the biggest arrangement, but it also **changes** the range into the smallest arrangement (it reverses everything). Code that ignores the return value, or a hand-written version that reverses the whole number when there is no pivot, prints `1234` for `4321`, and `12` for `210` (the digits `012`). **Lesson: "no next arrangement" is an answer of its own. Check for it before you build a number.**

**Wrong turn 2: `int`.** Reading `n` with `nextInt()` in Java throws an exception for every `n` above `2147483647`, and even `n = 2147483647` itself has the answer `2147483674`, which does not fit. **Lesson: `10^18` needs `long` / `long long`. In JavaScript, a `number` is not exact above `2^53`, so work on the digit string directly.**

**Wrong turn 3: swap with the first bigger digit from the left.** Scanning the tail from the left finds the **biggest** jump, not the smallest:

```cpp
int q = p + 1;
while (d[q] <= d[p]) q++;
```

For `1432` the first tail digit bigger than 1 is the 4, giving `4` + reversed `132` = `4231`. That is bigger than `n`, but not the next one. **Lesson: the tail is non-increasing, so the smallest bigger digit is the last one, found from the right.**

**Wrong turn 4: strict comparisons.** With `d[p] > d[p + 1]` in the pivot scan, `1221` stops at the equal pair `2 2` and calls the second 2 the pivot; then no tail digit is bigger than it, and the partner scan runs off the end. With `d[q] < d[p]` in the partner scan, the partner of `1221` becomes the last `1`, equal to the pivot; swapping equal digits changes nothing, and reversing the tail gives `1122`, which is **smaller** than `n`. **Lesson: the pivot is strictly smaller than its right neighbour, and the partner is strictly bigger than the pivot; so the loops that skip past digits must use `>=` and `<=`.**

**Wrong turn 5: count up.** The brute force: correct, and hopeless for `199999999999999999`. **Lesson: when the gap can be `10^17`, build the answer directly.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `n` read as a 64-bit number? Yes.
- Do we turn `n` into its digits with the library (`to_string`, `Long.toString`, `str`) instead of dividing by 10 and getting the digits backwards? Yes: the scans need `d[0]` to be the leftmost digit.
- Does the pivot scan use `>=` and stop at `p < 0`? Yes.
- Do we return `-1` (and not build a number) when there is no pivot? Yes.
- Does the partner scan go from the **right** and use `<=`? Yes.
- Do we reverse only `d[p + 1 ..]`, not the whole number? Yes.
- Do we print one line per number, all at the end? Yes.

A few language notes. In C++, `next_permutation` would do steps 1 to 3 in one call, but here we write `nextPerm` ourselves (and never call our function `next`, because `std::next` exists); `to_string` and `stoll` convert between the number and its digits. In Java there is no library next permutation, so we write the three steps on a `char[]`, with a small loop of two indices for the reverse, and use `Long.toString` and `Long.parseLong`. In C, `sprintf` with `%lld` gives the digits and we rebuild the number digit by digit. In JavaScript, we never turn the input into a `Number`: we split the string into digit characters, compare them as characters (`'0' < '9'` works), and join them back. In Python, integers have no limit, so only the logic can go wrong.

If you write C++ in a contest, you would normally use the library instead of your own function, and it is worth knowing exactly how it behaves:

```cpp
string d = to_string(n);
if (next_permutation(d.begin(), d.end())) answer = stoll(d);
else answer = -1;
```

`next_permutation` returns `true` and changes `d` into the next arrangement, or returns `false` and changes `d` into the **smallest** arrangement. The `if` around it is what prevents wrong turn 1. It also handles repeated digits correctly, because it uses the same `>=` and `<=` logic inside. Writing it once by hand, as here, is still the best way to remember why it works, and in Java you have no choice.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the pivot and its partner for each number, the reverse of the tail, and the case with no pivot.

[[visual:next-bigger-dry-run]]

### What is the time complexity?

Each scan and the reverse walk at most `d` digits, where `d ≤ 19`. So each number costs `O(d)`, a few dozen steps, and all `10^4` numbers together take well under a million steps. The time complexity is `O(t · d)`. Counting up could cost `10^17` or more steps for a single number.

### What is the space complexity?

Just the digits of one number: `O(d)`.

### Interesting observations

- The answer is `-1` **exactly** when the digits are non-increasing from left to right; a quick check of that is a good first test.
- Calling `nextPerm` repeatedly from the sorted digits lists every distinct arrangement in dictionary order, with no repeats even when digits repeat. That is another solution to the arrangements problem of this chapter, without recursion.
- Over all arrangements, the pivot is usually near the right end: on average the work is a constant number of steps, even though one call can cost `O(d)`.
- The mirror problem, the **largest number smaller** than `n`, uses the same steps with every comparison flipped (it is `prev_permutation` in C++). There a leading zero **can** appear, so you must check the first digit.
- The same three steps work for any list you can compare: letters, numbers, even words.
- The pivot is also where the answer and `n` first differ. Everything to its left is copied unchanged, which is why the answer stays close to `n` when the pivot is near the right end, and jumps far when the pivot is near the front.
- How did we test this? Three ways. First, the brute force on every number up to 5 digits, which checks every pivot position, every repeat pattern and every `-1`. Second, the round trip: starting from the sorted digits of a 6-digit number and calling `nextPerm` until it returns false must visit exactly as many numbers as the multinomial formula says, all different and increasing. Third, the big cases by hand: `10^18`, eighteen 9s, and `199999999999999999`.

### Common mistakes

- Printing the wrapped-around smallest number instead of `-1`.
- Reading `n` or building the answer in an `int`.
- In JavaScript, converting to a `Number` and losing digits above `2^53`.
- Searching the partner from the left, which finds the biggest bigger digit.
- Strict `>` or `<` in the scans, which break on equal digits.
- Forgetting the reverse, or reversing the whole number.
- Naming your function `next` in C++.
- Getting the digits by `n % 10` in a loop and forgetting that they come out right to left, so the pivot scan runs on the reversed number.

### Edge cases our tests check

One digit; two digits both ways; two equal digits; `120`, `210`, `102`, `201` with a zero; short and long tails; many equal digits such as `122333` and `333221`; a partner that is not the first bigger digit (`59876`); all-equal numbers; a 1 followed by zeros (`10`, `100`, `1000`, `10^18`); `2147483647` and `2147483648` around the `int` limit; eighteen 9s; `199999999999999999`, whose answer is far away; and files with `10^4` numbers of up to 19 digits, many with long non-increasing tails or no answer.

### Interview follow-ups

- "Find the **previous** (largest smaller) number with the same digits." Flip the comparisons; watch for a leading zero.
- "Find the `k`-th next number." For small `k`, call `nextPerm` `k` times. For big `k`, rank the digits, add `k`, and unrank, with blocks sized by multinomials because digits repeat.
- "The answer must also be **even**." Generate next arrangements until the last digit is even, or think about which digit can end the number.
- "The input is a list of `10^5` numbers, and you need the next arrangement of the list." The same three steps in `O(n)`.
- "How many numbers with these digits are bigger than `n`?" That is the total number of arrangements minus the rank of `n`, from the rank problem of this chapter.
- "Answer `10^5` questions, each a number of up to `10^5` digits." Nothing changes in the idea: two scans and one reverse, linear in the length. Read the numbers as strings, since they do not fit in any integer type.
- "Is the next bigger number at most `2 · n`?" Build it first, then compare; for 18-digit numbers compare as strings of equal length, or as 64-bit numbers, since `2 · 10^18` still fits in a signed 64-bit integer.

**Reflection links a new idea to an old one: an odometer turns its rightmost wheel first and only carries to the left when that wheel is at its maximum; next permutation does the same, finding the rightmost place that is not yet at its maximum, bumping it by the least amount, and resetting everything to its right to the minimum.**
