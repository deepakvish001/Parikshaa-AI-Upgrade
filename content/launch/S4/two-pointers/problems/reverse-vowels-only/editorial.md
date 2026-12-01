## Problem

**Given a board `s` of `n` letters, small and capital, reverse the order of its vowels only (`a e i o u` and `A E I O U`). Every other letter stays in its place. Print the new board.**

```
Input:
10
IndoreChai

Output:
indareChoI
```

The vowels of `IndoreChai`, from left to right, are `I o e a i`. They sit at the places 0, 3, 5, 8 and 9. Reversed, the vowels are `i a e o I`, and they go back into the same 5 places. The consonants `n d r C h` never move. So the board reads `indareChoI`.

## Understand The Problem

Let's not jump to code. First let's be exact about what moves and what stays.

The board is a row of letters. Some places hold a vowel, the rest hold a consonant. **The set of vowel places does not change.** If place 3 held a vowel before, it holds a vowel after, maybe a different one. If place 1 held `n`, it still holds `n`. Only the **contents** of the vowel places are shuffled, and the shuffle is a reversal: the first vowel place gets the last vowel, the second vowel place gets the second last vowel, and so on.

The details that decide the output:

- **Both cases are vowels.** `A` is a vowel just like `a`. A board like `IndoreChai` starts with a capital vowel, and it must move.
- **A vowel keeps its own case.** The letter moves as it is. The capital `I` from place 0 lands at place 9 as a capital `I`. We do not change any letter, we only move it.
- **`y` is not a vowel.** `TrySkyGym` has no vowels at all.
- **The board has only letters.** No spaces, no digits, no punctuation. `n` is at least 1.

The shape of the solution before we know it:

```
read n and s -> swap the vowels so their order is reversed -> print s
```

> **Note:** When a problem says "reverse only some items", write down which positions are fixed and which contents move. Here the positions of the vowels are fixed and the vowels themselves move. Mixing these 2 up is how people end up reversing the whole string.

### Questions about the input

- How long can the board be? **From 1 to 2 · 10^5 letters.**
- Can the board have no vowels? **Yes.** Then nothing moves.
- Can the board be only vowels? **Yes.** Then the whole board is reversed.
- Can the same vowel appear twice? **Yes.** Swapping 2 equal letters changes nothing, and that is fine.
- Can there be spaces? **No.** We can read the board as one word.

### Questions about the output

- How long is the output? **Exactly `n` letters**, the same length as the input.
- Is there always an answer? **Yes.** Even a board with no vowels has an answer: itself.
- Can 2 different outputs both be right? **No.** The reversal fixes every place.

Short questions, but they decide the code: the vowel test needs 10 letters, not 5, and the loop must handle a board with 0 or 1 vowel without breaking.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few boards by hand first.

**Example 1:** `IndoreChai` → `indareChoI`.

**Why this example?** It has 5 vowels, an odd number, so the middle vowel `e` stays where it is. It starts with a capital vowel, which a check for small vowels only would miss. And its consonants sit in uneven gaps between the vowels, so one side has to walk further than the other.

**Example 2:** `TrySkyGym` → `TrySkyGym`.

**Why this example?** No vowels at all, and 3 `y` letters that look like they might be vowels. The answer is the board itself. Any code that assumes "there is at least 1 vowel" breaks here.

**Example 3:** `AmritsarDhaba` → `amratsarDhibA`.

**Why this example?** The capital `A` at the front and the small `a` at the back trade places. It shows that the case travels with the letter. It also has 3 equal `a` vowels, so some swaps change nothing.

Let's start from index 0 on Example 1 and do it the slow, sure way:

- Walk the board and note the vowels with their places: `I` at 0, `o` at 3, `e` at 5, `a` at 8, `i` at 9.
- Reverse the list of vowels: `i a e o I`.
- Put them back into the places 0, 3, 5, 8, 9 in this new order: place 0 gets `i`, place 3 gets `a`, place 5 gets `e`, place 8 gets `o`, place 9 gets `I`.
- The board is now `i n d a r e C h o I`, that is `indareChoI`.

Observations:

- **Place 0 and place 9 swapped their vowels.** So did place 3 and place 8. Place 5, in the middle, kept its own.
- **The reversal pairs the k-th vowel from the left with the k-th vowel from the right.** This is the same pairing as reversing an array, but counted over vowels only.
- **Consonants are just obstacles.** They are never read into the answer, only stepped over.
- **We must look at every letter at least once.** A vowel can hide anywhere, so no solution is faster than O(n).

### Brute force

The steps we did by hand are already a correct program.

```
spots = []          // places of the vowels, left to right
for i = 0 to n - 1:
    if s[i] is a vowel: spots.append(i)
picked = the letters s[spots[0]], s[spots[1]], ...
reverse(picked)
for k = 0 to len(spots) - 1:
    s[spots[k]] = picked[k]
print s
```

It is clearly right: the places stay the same, and the letters placed into them are the vowels in reverse order.

How slow is it? It is not slow at all: 1 pass to collect, 1 reversal, 1 pass to write back. That is O(n) time. It uses 2 extra lists of up to `n` items, so O(n) extra memory. For `n = 2 · 10^5` it finishes instantly. This is our `brute.py`, and it is a fine checker for the small tests.

So why look further? Because this chapter is about a habit: **when the answer is a pairing of the leftmost with the rightmost, two pointers do it in place, with no extra list.** In an interview, the follow-up to the list version is almost always "can you do it without extra memory?". And in the bigger problems of this chapter, the extra list is not an option. Let's learn the pattern on a problem where we can check it easily.

> **Note:** A brute force does not have to be slow. Here it is O(n) with extra memory. The better solution improves the memory, not the time. Always say which resource you are saving.

### Optimal

The pairing "first vowel with last vowel, second with second last" is exactly what **two pointers from opposite ends** produce. Put `l` at the start and `r` at the end:

- If `s[l]` is not a vowel, it is not part of any pair. Move `l` one step right.
- Else, if `s[r]` is not a vowel, move `r` one step left.
- Else both stand on vowels. They are the next pair from the outside in. Swap them, then move both inward.
- Stop when `l` and `r` meet or cross.

```
l = 0, r = n - 1
while l < r:
    if s[l] is not a vowel: l = l + 1
    else if s[r] is not a vowel: r = r - 1
    else:
        swap(s[l], s[r])
        l = l + 1
        r = r - 1
print s
```

Let's walk Example 1, `I n d o r e C h a i`, places 0 to 9.

- `l = 0, r = 9`: `I` and `i` are both vowels. Swap. The board is `i n d o r e C h a I`. Now `l = 1, r = 8`.
- `l = 1`: `n` is not a vowel. `l = 2`.
- `l = 2`: `d` is not a vowel. `l = 3`.
- `l = 3, r = 8`: `o` and `a` are both vowels. Swap. The board is `i n d a r e C h o I`. Now `l = 4, r = 7`.
- `l = 4`: `r` (the letter) is not a vowel. `l = 5`.
- `l = 5, r = 7`: `e` is a vowel, `h` is not. `r = 6`.
- `l = 5, r = 6`: `C` is not a vowel. `r = 5`.
- `l = 5, r = 5`: `l < r` is false. Stop.

The board is `indareChoI`, the same as the brute force. The middle vowel `e` was never swapped, because both pointers reached it at the same time.

**Why is it correct?** Look at the vowels only, numbered 1 to `m` from the left. Claim: when `l` and `r` both stop on vowels for the k-th time, `l` is on vowel number `k` and `r` is on vowel number `m - k + 1`. At the start, `l` sits left of every vowel and `r` right of every vowel. `l` only skips consonants, so the first vowel it stops on is vowel 1; `r` only skips consonants, so the first vowel it stops on is vowel `m`. After the swap, both move past their vowel, and the same reasoning gives vowels 2 and `m - 1`, and so on. A pointer never skips a vowel, because it only moves past a letter that is a consonant, or past a vowel it just swapped. The loop stops when `l ≥ r`: then every pair `(k, m - k + 1)` with `k < m - k + 1` is swapped, and the middle vowel, if `m` is odd, stays. That is exactly the reversal.

Each step moves at least 1 pointer by 1, and the gap `r - l` starts at `n - 1`, so the loop runs at most `n - 1` times.

Now the tempting wrong turns.

The first is to check only `aeiou`. It works on `TrySkyGym` and on many lowercase boards. **But this gives the wrong answer!** On `IndoreChai` the capital `I` is treated as a consonant, so `l` walks past it. The pairs shift: `o` pairs with `i`, and `e` with `a`. Let's write out the exact wrong output, because it is a good lesson. The small vowels are `o e a i` at places 3, 5, 8, 9. Reversed: `i a e o`. The board becomes `I n d i r a C h e o`, that is `IndiraCheo`. The capital `I` is stuck at the front. The lesson: **when a problem says "both cases", test a capital vowel in the very first sample you try.**

The second is to reverse the whole board. Reversing is the most famous two-pointer move, so the hand types it first. On `IndoreChai` it gives `iahCerodnI`. Every consonant moved. The lesson: two pointers from the ends is a tool, and here it must be fed only the vowels. The skipping is the whole problem.

The third is the subtle one. The loop moves both pointers on every step, and swaps only when both stand on vowels:

```
while l < r:
    if s[l] is a vowel and s[r] is a vowel: swap
    l = l + 1
    r = r - 1
```

It looks neat. On `IndoreChai` it swaps `I` and `i` at the ends, then never lines up 2 vowels again, and prints `indoreChaI`: the `o` and the `a` should have traded places but did not. A tiny board shows the reason more clearly: `aebc`. `l = 0` is on `a`, `r = 3` is on `c`. Not both vowels, so no swap, and both move. `l = 1` is on `e`, `r = 2` is on `b`. No swap, both move. Stop. The output is `aebc`, but the right answer is `eabc`: the 2 vowels should trade places. The vowel `a` at `l` was waiting for a partner, and the program walked it past. **A pointer that stands on a vowel must wait until the other pointer also finds one.** That is why the optimal loop moves only one pointer in the skipping branches.

> **Note:** In "skip and swap" two-pointer loops, write the three branches in this order: skip on the left, skip on the right, act on both. Each branch moves only the pointers it has finished with.

**C++: the vowel test as a `switch`, the board as a `string`.**

```cpp
bool isVowel(char c) {
    switch (c) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            return true;
        default:
            return false;
    }
}

int l = 0, r = n - 1;
while (l < r) {
    if (!isVowel(s[l])) l++;
    else if (!isVowel(s[r])) r--;
    else { swap(s[l], s[r]); l++; r--; }
}
cout << s << "\n";
```

`l` and `r` are `int`, not `size_t`. With `n = 1`, `r` starts at 0, and nothing goes below 0 here, but in loops where `r` can step past 0 an unsigned `r` wraps to a huge number. Keeping both signed is the safe habit.

**Java: a `char[]`, because a `String` cannot be changed.**

```java
static boolean isVowel(char c) {
    return "aeiouAEIOU".indexOf(c) >= 0;
}

char[] s = in.next().toCharArray();
int l = 0, r = n - 1;
while (l < r) {
    if (!isVowel(s[l])) l++;
    else if (!isVowel(s[r])) r--;
    else { char t = s[l]; s[l] = s[r]; s[r] = t; l++; r--; }
}
System.out.println(new String(s));
```

Building the answer with `+=` on a `String` inside a loop would copy the string every time, O(n^2) in total. The `char[]` is changed in place and turned into a `String` once at the end.

## Writing The Solution

If the walk-through is clear, the code is short. Sanity checks first:

- Does the vowel test accept all 10 letters, `aeiou` and `AEIOU`, and reject `y`?
- Does each skipping branch move only 1 pointer?
- Does the swap branch move both pointers after swapping?
- Is the loop condition `l < r`, so a pointer never swaps with itself or crosses the other?
- Does a board with 0 or 1 vowel come out unchanged?
- Is the output the whole board, all `n` letters, on 1 line?

[[code-tabs]]

All 5 programs use the same loop. Python turns the board into a list, because Python strings cannot be changed, and joins it at the end. C keeps the board in a `char` array of size `2 · 10^5 + 5`, so the end marker fits. JavaScript splits the board into an array of letters and joins it back. Java reads the word with the `In` reader and works on a `char[]`.

## Testing / Reflection

Let's run the code on Example 1 and watch the pointers skip and swap.

[[visual:vowel-swap-dry-run]]

The first step swaps `I` and `i` at the 2 ends. Then `l` skips 2 consonants while `r` already waits on `a`. After the second swap, `r` skips 2 consonants and meets `l` on `e`, the middle vowel, and the loop stops.

**Time complexity:** O(n). Every loop step moves `l` right or `r` left (or both), and they start `n - 1` apart, so there are at most `n - 1` steps. Each step is 1 vowel test and maybe 1 swap. For `n = 2 · 10^5` that is under 2 · 10^5 steps.

**Space complexity:** O(1) extra beyond the board itself. The brute force needs O(n) for its 2 lists.

Interesting observations:

- **Reversal is opposite-end pairing.** Any time the k-th item from the left pairs with the k-th from the right, think of `l` and `r` moving toward each other.
- **Skipping turns "reverse a subset" into "reverse an array".** The consonants are invisible to the pairing, so the pointers just step over them.
- **Only the pointer that is not ready moves.** A pointer on a vowel is holding a place in a pair; moving it loses the pair.
- **The middle vowel stays.** With an odd number of vowels, the pointers meet on it.
- **Case is data, not a rule.** We never change a letter's case; we only move letters.

How we tested it:

- The brute force, collect, reverse and write back, checked every small test.
- Boards where every vowel is a capital catch a test for small vowels only.
- Boards with all vowels packed at the front and a few at the very end make the pointers move at very different speeds, and catch the loop that moves both pointers every time.
- Random boards with consonants catch reversing the whole board.
- Boards of only consonants, only `y`, only 1 vowel, and only vowels check the 4 extreme shapes.
- Boards of `2 · 10^5` letters check the speed and that nothing is built with slow string copies.

Common mistakes:

- Listing only `aeiou` as vowels.
- Counting `y` as a vowel.
- Reversing the whole board.
- Moving both pointers in every step.
- Using `l <= r` and then swapping a letter with itself, harmless here but a bad habit in loops that count pairs.
- In Java, building the board with `String +=` in a loop.

Related problems in this chapter: `clean-palindrome-first-mismatch` (the same skip-from-both-ends loop, but comparing instead of swapping), `is-subsequence-word` (two pointers that move in the same direction over 2 strings), and `squares-of-sorted-signed` (two pointers from the ends that pick the larger side each time).

Interview follow-ups:

- **What if the board had spaces and punctuation?** Nothing changes: they are not vowels, so the pointers skip them like consonants.
- **What if you must reverse the consonants instead?** Flip the test: skip vowels, swap consonants. The loop is the same.
- **What if each vowel must move to the place of the next vowel, in a circle, instead of reversing?** That is a rotation, not a pairing. Collect the vowel places and shift; two pointers from the ends no longer match the pattern.
- **What if the string is a stream and you cannot see the end?** Then you cannot start `r` at the end. You must store the vowels you have seen, which is the list method.
- **What if you are given many boards and must answer quickly?** Each board is O(its length), so the total is O(total length). No preprocessing is needed.

**Revision card:** `l = 0`, `r = n - 1`; while `l < r`: if `s[l]` not a vowel, `l++`; else if `s[r]` not a vowel, `r--`; else swap, `l++`, `r--`. Vowels are `aeiouAEIOU`. O(n) time, O(1) extra.

**When the k-th from the left pairs with the k-th from the right, start two pointers at the ends, let each one skip what does not belong, and move a pointer only when it has nothing left to wait for.**
