## Problem

**For each of `t` sets of number cards, decide whether all the cards can be split into 2 non-empty groups so that the sum of each group is odd. Print YES or NO; any letter case is accepted.**

```
Input:
4
3
1 2 3
2
5 7
1
4
2
2 3

Output:
YES
YES
NO
NO
```

`1 2 3` can be split as `{1}` and `{2, 3}`: the sums are 1 and 5, both odd. `5 7` gives `{5}` and `{7}`. `4` is a single card, so 1 group would be empty. `2 3` has only 2 ways to split, and both give the sums 2 and 3: 1 of them is even.

## Understand The Problem

In our own words: Meera has a pile of cards with integers on them. Every card must go to team A or team B, no card is left out, and no team is empty. Each team adds up its cards. Both totals must be odd. We only answer YES or NO; we do not have to show the split.

The phrases that matter:

- **"every card goes to exactly 1 group".** We cannot throw a card away. So the 2 group sums always add up to the total of all cards. This 1 fact will carry most of the solution.
- **"2 non-empty groups".** Each group has at least 1 card. A set with `n = 1` can never be split, whatever the card says.
- **"the integers may be negative or 0".** A card can show `-3`. Is `-3` odd? Yes: it is `2 · (-2) + 1`. Odd and even are about the remainder when we divide by 2, and the sign does not change that. But, as we will see, the `%` operator of C++ and Java does not agree with this sentence unless we are careful.
- **"`t` card sets" and "the sum of `n` is at most 2 · 10^5".** All sets together have at most 2 · 10^5 cards. We may look at every card a few times, but we cannot try all splits.

Now the budget. A set with `n` cards has `2^n` ways to give each card to team A or team B. Even `n = 40` gives about 10^12 ways, and our `n` can be 2 · 10^5. So the brute force is only a tool for checking small cases. We need a rule that looks at each card once.

This chapter sorts easy Codeforces problems into a few families. This one is a **parity** problem: the statement talks about odd and even sums. For a parity problem, there is 1 question to ask before anything else.

> **Note:** The first question to ask in a parity problem: what does odd or even of each part tell us about odd or even of the whole? Here the parts are the 2 groups, and the whole is the total of all cards.

Let us recall the 3 rules of parity that we use all the time:

- even + even = even, for example 4 + 6 = 10;
- odd + odd = even, for example 3 + 5 = 8;
- even + odd = odd, for example 4 + 3 = 7.

From these rules follows the main fact: **the sum of many integers is odd exactly when the number of odd integers among them is odd.** The even numbers never change the parity of a sum. Each odd number flips it. So start from 0 (even) and flip once per odd number: after `c` odd numbers, the sum is odd when `c` is odd. Negative numbers follow the same rules, because `-3` is odd and `-4` is even in exactly the same sense.

## Coming Up With The Solution

**The first question to ask:** both group sums must be odd, and they add up to the total. What does that say about the total?

odd + odd = even. So the total must be even. That is a fact we can check without trying any split. But is it enough? We do not know yet. We work small cases by hand.

**Example 1:** `1 2 3` → YES.

**Why this example?** It is the first sample, and it shows the shape of a good split. The total is 6, which is even. We put the odd card `1` alone in group A: its sum is 1, odd. Group B gets `2 3` with sum 5, also odd. Notice what we did: we did not search. We picked 1 odd card and let it stand alone.

**Example 2:** `2 4` → NO.

**Why this example?** The total is 6, even, just like Example 1. But there are only 2 splits, and both are `{2}` and `{4}`. Both sums are even. In fact any group of even cards has an even sum, so no group here can ever be odd. The total being even is **not** enough. Each group needs at least 1 odd card inside it.

**Example 3:** `7 7 7` → NO.

**Why this example?** Here every card is odd, so every group has an odd card. But the total is 21, odd. 2 odd sums would add up to an even number, so the total rules this out at once. Having 2 or more odd cards is **not** enough either.

**Example 4:** `-3 -5 2` → YES.

**Why this example?** It has negative cards. `-3` and `-5` are both odd. Put `-3` alone: its sum is `-3`, odd. The rest is `-5 + 2 = -3`, odd too. Negative numbers do not change the logic. They only change how we must test "is this odd?" in code.

**Example 5:** `4` → NO, and `9` → NO.

**Why this example?** With 1 card, 1 group is always empty. The rule we are about to guess must say NO here even for the odd card `9`.

Now let us write the small cases in 1 table. Call `c` the number of odd cards in the set.

| cards | `c` | total | answer |
|---|---|---|---|
| `4` | 0 | even | NO |
| `9` | 1 | odd | NO |
| `2 4` | 0 | even | NO |
| `2 3` | 1 | odd | NO |
| `5 7` | 2 | even | YES |
| `1 2 3` | 2 | even | YES |
| `7 7 7` | 3 | odd | NO |
| `1 1 1 1 2 2` | 4 | even | YES |

**The guess:** the answer is YES exactly when `c` is even and `c ≥ 2`. Every row of the table agrees. But a table is not a proof. The chapter's warning is exactly this: a pattern that fits a few examples can still be false. So before we code it, we prove it in both directions.

**The tempting wrong turn.** Look at the 3 samples alone. In every sample, the answer is YES exactly when the total is even and `n ≥ 2`. That is a very natural guess: "2 odd sums make an even total, so check the total". It passes all 3 samples. **But this gives the wrong answer!** On `2 4` it says YES, because 6 is even and there are 2 cards. The true answer is NO, as Example 2 showed. The samples simply did not contain a set made of even cards only. The hidden tests do, and the guess gets WA. The guess checked 1 necessary condition and forgot the other.

### Brute force

Try every way to give each card to group A or group B. Skip the 2 ways where 1 group is empty. For each way, add up both groups and check that both sums are odd.

```
for mask in 1 .. 2^n - 2:
    sa = sum of a[i] with bit i of mask set
    sb = sum of the other a[i]
    if sa is odd and sb is odd: answer YES
answer NO
```

It is the statement written as a loop, so it is correct. It costs about `2^n · n` steps. For `n = 16` that is about a million steps, which is fine. For `n = 60` it would already take longer than the age of the universe. We keep it for the stress test, on sets of at most 8 cards.

### Optimal

We prove the guess: **YES exactly when `c` is even and `c ≥ 2`.**

**Proof, part 1: if a good split exists, then `c` is even and `c ≥ 2`.** Take any good split into groups A and B.

- The sum of A is odd. By the main fact, A contains an odd number of odd cards, so at least 1. The same holds for B. The groups do not share cards, so the set has at least 2 odd cards: `c ≥ 2`.
- Both sums are odd, so the total is odd + odd = even. By the main fact again, the total is even exactly when `c` is even. So `c` is even.

**Proof, part 2: if `c` is even and `c ≥ 2`, then a good split exists.** We build it. Choose any 1 odd card and put it alone in group A. Its sum is that card, which is odd. Group B gets all other cards. Group B is not empty: there is at least 1 more odd card, because `c ≥ 2`. Group B contains exactly `c - 1` odd cards, and `c - 1` is odd, because `c` is even. By the main fact, the sum of group B is odd. Both groups are non-empty and both sums are odd.

Both directions hold, so the rule is exactly right. Notice that the proof also explains the 2 wrong guesses. "The total is even" is the second bullet of part 1, and "at least 2 odd cards" is the first bullet. Each wrong guess kept 1 bullet and dropped the other. Part 2 shows that the 2 bullets together are enough.

Notice also what happened to `n = 1`. We never needed a special case. With 1 card, `c` is 0 or 1, and both fail the rule. A rule that is proved does not need extra patches.

```
answer(cards):
    c = number of cards x with x odd
    return YES if c is even and c >= 2, else NO
```

That is 1 pass over the cards: `O(n)` per set, `O(sum of n)` in total.

**Testing "is x odd?" in code.** This is the second trap, and it is about the language, not the maths. In Python, `-3 % 2` is `1`: Python's `%` always gives a remainder with the sign of the divisor. In C++, Java, C and JavaScript, `-3 % 2` is `-1`: the remainder takes the sign of the left side. So the test `x % 2 == 1` is false for `x = -3` in C++ and Java, and a negative odd card is counted as even. On `-3 -5 2` such a program counts 0 odd cards and prints NO. The right answer is YES.

**But this gives the wrong answer too!** And this time the logic was right. The fix is small: test `x % 2 != 0`. A number is odd exactly when its remainder is not 0, and 0 has no sign. Another safe test is `(x & 1) == 1`, which looks at the last bit; for negative numbers in two's complement the last bit is also 1 exactly when the number is odd.

> **Note:** In C++ and Java, write `x % 2 != 0` for "x is odd", never `x % 2 == 1`. The second form silently fails for every negative odd number.

**C++ details.** The values fit in `int`, since `|a_i| ≤ 10^9`. We never add the cards, so there is no sum to overflow. That is a small bonus of the parity rule: the wrong solution that adds all cards must use `long long` for its sum, because 2 · 10^5 cards of size 10^9 add up to 2 · 10^14. Read with `cin` after `ios::sync_with_stdio(false)`, and build the output in 1 string.

**Java details.** Read with a fast reader. `StreamTokenizer` reads numbers as `double`; values up to 10^9 are exact in a `double`, so it works here, but a hand-written byte reader that knows the `-` sign is safer when values grow. Collect the answers in a `StringBuilder` and print once.

## Writing The Solution

A checklist from the statement, before typing:

- Do we count odd cards with a test that works for negative numbers?
- Do we answer YES only when the count is even **and** at least 2?
- Is every answer exactly `YES` or `NO`, 1 per line?
- Do we reset the count for every card set?

We print `YES` and `NO` in upper case, as the statement shows them. The checker would accept `yes` too, but printing exactly what the statement shows keeps local testing simple.

[[code-tabs]]

The C++, Java, C and JavaScript versions test `x % 2 != 0`. The Python version could use either form, because Python's `%` never gives `-1` here, but we write `!= 0` too, so the 5 versions read the same. None of the versions adds the cards up.

## Testing / Reflection

Let us watch the code on sample 1: `1 2 3`, `5 7`, `4` and `2 3`.

[[visual:odd-split-dry-run]]

For `1 2 3` the count is 2: even and at least 2, so YES. For `5 7` the count is 2 again: YES. For `4` the count is 0, which is even but less than 2: NO. For `2 3` the count is 1, which is odd: NO. The 4 answers match the expected output.

First, run the 3 samples. All 3 pass even for the "total is even" guess, which is exactly why samples are not enough. So we also check a few cases by hand, picked to break each wrong idea:

- `2 4`: only even cards. The count is 0, so NO. This breaks the "total is even" guess.
- `7 7 7`: 3 odd cards. The count is odd, so NO. This breaks "at least 2 odd cards".
- `-3 -5 2`: the count is 2, so YES. This breaks `x % 2 == 1` in C++ and Java.
- `9`: 1 card. NO.

Then the stress test: the brute force against our solution on many small random sets, with values from -6 to 6, so that negative numbers, zeros, odd and even cards all appear often.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

When we ran this, all 300 rounds matched. When we ran the same loop with the "total is even" program in place of `./ref`, it stopped in round 2, on the set `0 4 0`. The brute force is slow, but it has no opinions: it does not believe a pattern, it checks every split.

For time, the largest input matters: 2 · 10^5 cards. The C++ solution reads them in about 0.01 seconds, and the Python solution in under 0.1 seconds. Reading the input is the whole cost.

> **Note:** A guess that fits every sample is only a guess. Before you submit, try to break it with the smallest case you can think of, like 2 even cards. If you cannot break it, prove it.

**Time complexity:** O(n) per card set, O(sum of `n`) over all sets.

**Space complexity:** O(1) besides the input, since we only keep a counter.

Interesting observations:

- **Parity of a sum = parity of the count of odd terms.** We never needed the values, only whether each is odd. That is why the solution has no overflow risk.
- **Necessary conditions come in pairs here.** "Total even" and "at least 2 odd cards" are both needed, and neither is enough alone. Each popular wrong guess keeps exactly 1 of them.
- **A construction proves "enough".** To show that the conditions are sufficient, we did not argue in general; we built a split: 1 odd card alone, everything else together.

Common mistakes:

- Checking only that the total is even.
- Checking only that there are 2 or more odd cards.
- Testing `x % 2 == 1` in C++ or Java with negative numbers.
- Adding all cards in an `int` (only a problem for solutions that add; ours does not).

Related problems in this chapter: `parity-swap-sort` (a parity invariant that decides whether an array can be sorted) and `equal-after-doubling` (powers of 2 and what a doubling move can never change).

Interview follow-ups:

- **What if we need `k` groups, each with an odd sum?** Each group needs an odd number of odd cards, so `c ≥ k`, and the total parity gives `c ≡ k (mod 2)`. Also `n ≥ k`. These are enough: put `k - 1` odd cards alone, and the rest, with `c - k + 1` odd cards (an odd number), forms the last group.
- **What if both sums must be even instead?** Then the total must be even, so `c` is even. If there is an even card, put it alone, and the rest has `c` odd cards, an even number. If all cards are odd, put 2 of them together; the rest must be non-empty, so `n ≥ 4`. So for all-odd sets, `n = 2` is NO.
- **What if we must print the groups?** Print the index of 1 odd card as group A, and every other index as group B. The checker would then have to verify any valid split.

**Ask what parity says about the whole, prove the guess in both directions, and test oddness with `x % 2 != 0`: a pattern that fits the samples is not yet a proof.**
