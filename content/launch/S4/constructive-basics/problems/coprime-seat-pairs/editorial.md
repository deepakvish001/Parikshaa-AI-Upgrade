## Problem

**Split the tokens `1, 2, ..., 2n` into `n` teams of 2, so that the 2 numbers of every team have gcd 1. The tokens `x` and `y` must be in the same team. Print any such split, or `-1` if there is none.**

```
Input:
4
3 2 5
2 1 3
4 5 2
3 3 6

Output:
2 5
1 6
3 4
-1
5 2
1 6
3 4
7 8
-1
```

Night 1 has the tokens 1 to 6, and the friends hold 2 and 5. The split `2 5`, `1 6`, `3 4` works: gcd(2, 5) = 1, gcd(1, 6) = 1, gcd(3, 4) = 1. Night 2 has the tokens 1 to 4 and the friends 1 and 3; the other tokens are 2 and 4, which must team up, and gcd(2, 4) = 2. So `-1`. Night 4: the friends' own team, 3 and 6, has gcd 3, so `-1` at once.

This is a **construction** problem: we print any valid split, and a checker tests it. It also has a twist. Without the friends it would be a one-line trick. With 1 fixed team, we must find out exactly when a split exists, and prove it.

## Understand The Problem

Let's rebuild the problem from the bottom.

**Coprime** means: no number bigger than 1 divides both. `gcd(4, 9) = 1`, so 4 and 9 are coprime. `gcd(4, 6) = 2`, so 4 and 6 are not.

What must the output be, for 1 night?

- **Exactly `n` teams,** each with 2 tokens.
- **Every token from 1 to `2n` appears exactly once.** No token is left out, and no token is in 2 teams.
- **Every team is coprime.**
- **1 of the teams is `x` and `y`.** In either order: `5 2` is the same team as `2 5`.
- **Or `-1`,** when no such split exists.

The shape of the solution, before we know it:

```
read n, x, y -> can the rest be paired? -> no: print -1 -> yes: print the friends' team and the other teams
```

> **Note:** The order of the teams and the order inside a team do not matter. The checker reads 2 tokens at a time as 1 team. So do not spend effort sorting your teams to look like the sample. Spend it on proving that each team is coprime.

### Questions about the input

- How many nights? **Up to 10^4.**
- How big is `n`? **From 1 to `5 · 10^4`,** and the `n` of all nights add up to at most `5 · 10^4`. So at most 10^5 tokens to print in total.
- Are `x` and `y` different? **Yes,** and both are between 1 and `2n`.
- Is `x < y`? **Not necessarily.** Night 3 above has `x = 5, y = 2`.

### Questions about the output

- Is the answer unique? **Often not.** In night 3, besides `5 2`, `1 6`, `3 4`, `7 8`, the split `5 2`, `1 4`, `3 8`, `6 7` also works. The checker accepts any valid split.
- When is `-1` right? **That is the real question of this problem.** We will find an exact rule.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

**Step 0: the problem without friends.** Pair `1 2`, `3 4`, ..., `(2n - 1) 2n`. Why is every team coprime? Take neighbours `k` and `k + 1`. If some `d` divides both, then `d` divides their difference, `(k + 1) - k = 1`. The only positive number dividing 1 is 1. So **`gcd(k, k + 1) = 1` always.** This is the one fact the whole solution rests on.

**Example 1:** `n = 3, x = 2, y = 5` → `2 5`, `1 6`, `3 4`.

**Why this example?** The friends break the neat pattern `1 2, 3 4, 5 6`: token 2 is taken from team `1 2`, and token 5 from team `5 6`. The leftovers 1 and 6 are not neighbours. The example shows the fix: token 1 is coprime to **every** number, because the only divisor of 1 is 1.

**Example 2:** `n = 2, x = 1, y = 3` → `-1`.

**Why this example?** gcd(1, 3) = 1, so the friends' team itself is fine. Yet the answer is `-1`. Something other than the friends' gcd blocks it, and we must find what.

**Example 3:** `n = 3, x = 3, y = 6` → `-1`.

**Why this example?** Here the friends' team breaks the rule directly: 3 divides both. No matter how we pair the rest, this team fails.

Let's look at Example 2 closely, starting from index 0. The tokens are 1, 2, 3, 4. The friends take 1 and 3. Left: 2 and 4. They must form a team, and gcd(2, 4) = 2. Both are **even**.

That is the key: **2 even tokens are never coprime**, because 2 divides both. So in a valid split, every even token sits with an odd token. Let's count. The tokens 1 to `2n` contain exactly `n` evens and `n` odds. Every team must be "odd + even", so the friends' team must be "odd + even" too.

- If `x` and `y` are **both odd**, the other tokens have `n` evens but only `n - 2` odds. At least 2 evens get no odd partner. Impossible.
- If `x` and `y` are **both even**, then 2 divides both: their own team fails.

So a split can exist only if **`x` and `y` have different parity and `gcd(x, y) = 1`.** That is the invariant.

### Brute force

The plain way: backtracking. Keep the friends' team. Take the smallest token without a team, and try every free partner that is coprime with it. Recurse. If everything is paired, print it. If no partner works, go back.

```
search(free tokens):
    if none left: success
    a = smallest free token
    for every other free token b with gcd(a, b) = 1:
        team (a, b), search(the rest); if success: stop
    fail
```

It is correct: it tries every possible split. It is our `brute.py`, and it checks the small tests.

How slow is it? The number of ways to split `2m` tokens into pairs is `(2m - 1) · (2m - 3) · ... · 3 · 1`. For `2m = 10` that is 945. For `2m = 20` it is about 6.5 · 10^8. For `2m = 10^5` it is astronomically large. When the answer is `-1`, the search must try them all before it gives up. Only tiny `n` are possible.

### Optimal

We know the necessary condition. Now the construction proves it is also enough.

Assume `gcd(x, y) = 1` and `x`, `y` have different parity. Let `a = min(x, y)` and `b = max(x, y)`. Removing `a` and `b` cuts the row `1, 2, ..., 2n` into up to 3 **blocks** of consecutive free tokens:

```
[1 .. a-1]   a   [a+1 .. b-1]   b   [b+1 .. 2n]
```

The middle block has `b - a - 1` tokens. Since `a` and `b` have different parity, `b - a` is odd, so `b - a - 1` is **even**.

**Case 1: `a` is odd** (so `b` is even). The first block has `a - 1` tokens, an even number. The last block has `2n - b` tokens, an even number too. Every block has even length, so inside each block we can pair neighbours: `1 2`, `3 4`, and so on. Every team is `k, k + 1`, which is coprime.

**Case 2: `a` is even** (so `b` is odd). Now the first block has `a - 1` tokens, **odd**, and the last has `2n - b` tokens, also **odd**. Pairing neighbours would leave 1 token over in each. So we join the 2 leftovers first: team **token 1** (the first token of the first block) with **token `b + 1`** (the first token of the last block). gcd(1, anything) = 1, so this team is fine. Both tokens exist: `a ≥ 2`, so token 1 is free; `b` is odd and at most `2n - 1`, so `b + 1 ≤ 2n` is free. After removing them, the blocks are `[2 .. a-1]` with `a - 2` tokens, even; the middle block, even; and `[b+2 .. 2n]` with `2n - b - 1` tokens, even. Pair neighbours in each.

**A neat way to code both cases.** Mark `x`, `y` (and, in case 2, `1` and `b + 1`) as used. Then walk `v = 1, 2, ..., 2n`, skip used tokens, and pair the free ones 2 at a time in increasing order. Because every block has even length, each pair we form lies inside 1 block, and the 2 tokens are neighbours: the pair is `v - 1, v`. So every team is coprime.

So the rule is exact: **a split exists if and only if `gcd(x, y) = 1` and `x + y` is odd.** We tested this rule against the brute force on every `(n, x, y)` with `n ≤ 6`, and it agrees on all of them.

Let's walk Example 1 again: `n = 3`, friends 2 and 5. gcd(2, 5) = 1 and `2 + 5 = 7` is odd: possible. `a = 2` is even, so case 2: team `1 6`. Used: 1, 2, 5, 6. Walk: 3 free, 4 free → team `3 4`. Done: `2 5`, `1 6`, `3 4`.

And night 3 of the sample, friends 5 and 2: the same `a = 2, b = 5`, so `1 6` again, and then 3 4 and 7 8.

Now the tempting wrong turns.

The first wrong turn is to keep the friends and then pair the remaining tokens in sorted order **without** the fix for case 2. It feels like "pair neighbours, as before". **But this gives the wrong answer!** For `n = 3`, friends 2 and 5, the remaining tokens in order are 1, 3, 4, 6, and the pairs become `1 3` and `4 6`. gcd(4, 6) = 2. The tokens 4 and 6 are neighbours **in the list**, not neighbours **in value**. The lesson: the fact `gcd(k, k + 1) = 1` needs real neighbours. Check the block lengths, not just the list.

The second wrong turn is to check only the parity of the friends. Friends 3 and 6 have different parity, so this program goes ahead and prints a split that contains the team `3 6`, with gcd 3. The lesson: the fixed team is a team too. Every rule applies to it.

The third wrong turn is the opposite: check only `gcd(x, y) = 1`. Friends 1 and 3 pass that test. But both are odd, and the counting argument shows that 2 evens must then share a team. Any program that "just pairs the rest" prints a team like `2 4`. The lesson: a `-1` condition often has 2 independent parts. Find each one with its own small example.

The fourth wrong turn is to ignore the friends and print `1 2, 3 4, ...`. It is a correct answer to the problem without the twist, so it looks convincing, and it even passes when the friends happen to hold `2j - 1` and `2j`. Everywhere else the friends are split up. The lesson: read the twist twice. It is usually the whole problem.

> **Note:** When a fixed piece is forced into a construction, look at what it does to its surroundings. Here, removing 2 tokens leaves blocks, and the **parity of each block's length** decides whether neighbour pairing still works. Counting lengths is the whole proof.

**C++: the rule, the fix, then neighbours in order.**

```cpp
if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) { out += "-1\n"; continue; }
int a = min(x, y), b = max(x, y);
vector<char> used(2 * n + 2, 0);
used[x] = used[y] = 1;
out += to_string(x) + " " + to_string(y) + "\n";
if (a % 2 == 0) {
    used[1] = used[b + 1] = 1;
    out += "1 " + to_string(b + 1) + "\n";
}
int prev = 0;
for (int v = 1; v <= 2 * n; v++) {
    if (used[v]) continue;
    if (prev == 0) prev = v;
    else { out += to_string(prev) + " " + to_string(v) + "\n"; prev = 0; }
}
```

We name our function `gcdOf`, not `gcd`, so it does not clash with the standard library's `gcd` under `using namespace std`.

**Java: the same.**

```java
if (gcdOf(x, y) != 1 || (x + y) % 2 == 0) { out.append("-1\n"); continue; }
int a = Math.min(x, y), b = Math.max(x, y);
boolean[] used = new boolean[2 * n + 2];
used[x] = used[y] = true;
out.append(x).append(' ').append(y).append('\n');
if (a % 2 == 0) {
    used[1] = used[b + 1] = true;
    out.append("1 ").append(b + 1).append('\n');
}
int prev = 0;
for (int v = 1; v <= 2 * n; v++) {
    if (used[v]) continue;
    if (prev == 0) prev = v;
    else { out.append(prev).append(' ').append(v).append('\n'); prev = 0; }
}
```

`prev` holds the first token of a team that is still waiting for its partner; 0 means "nobody is waiting", which is safe because tokens start at 1.

## Writing The Solution

Sanity checks first:

- Is `-1` printed when gcd(x, y) > 1, and when `x` and `y` are both odd? (Both even is covered by the gcd.)
- Is the friends' team printed exactly once?
- In case 2, is the team `1, b + 1` added, with `b` the **larger** friend token?
- Does `x > y` work as well as `x < y`?
- Does `n = 1` work? The only friends' team is 1 and 2.
- Is the `used` array big enough for index `2n`, and is it fresh for every night?

[[code-tabs]]

All 5 programs follow the same plan. The C version clears its `used` array from 0 to `2n + 1` for every night, which keeps the total work bounded by the sum of `n`.

## Testing / Reflection

Let's run the code on Example 1, all 4 nights.

[[visual:quiz-teams-dry-run]]

Night 1 needs the fix `1 6` and then the neighbours `3 4`. Night 2 fails by parity. Night 3 needs `1 6`, then `3 4` and `7 8`. Night 4 fails because 3 divides both friends.

**Time complexity:** O(n + log(x)) per night: 1 gcd and 1 walk over `2n` tokens. O(total `n`) overall, about 10^5 steps.

**Space complexity:** O(n) for the `used` array.

**How would you write the checker?**

1. For each night, decide yourself whether a split exists: `gcd(x, y) = 1` and `x + y` odd. Never trust the contestant's `-1`.
2. If none exists, the next token must be `-1`.
3. Otherwise read exactly `2n` tokens as `n` teams of 2. Every token must be a whole number from 1 to `2n`, and no token may appear twice. With `2n` tokens and no repeats, every token appears exactly once.
4. Every team must have gcd 1, and 1 team must be `{x, y}`.
5. Reject extra output at the end.

That is our `checker.py`. The brute force does print a different split for night 3, `5 2`, `1 4`, `3 8`, `6 7`, because it tries the smallest partner first; the checker accepts both.

Interesting observations:

- **Neighbours are always coprime:** a common divisor divides the difference 1.
- **2 evens are never coprime:** so evens and odds must pair up, and counting them gives the `-1` rule.
- **Token 1 is the universal partner,** coprime to everything. It repairs the 1 bad case.
- **Block lengths decide neighbour pairing.** Even blocks pair up inside themselves; 2 odd blocks need 1 bridge team.

How we tested it:

- Friends that are both odd and coprime, like 1 and 3, or 3 and 5, catch a gcd-only check.
- Friends with different parity and a common factor, like 3 and 6 or 5 and 10, catch a parity-only check.
- Friends whose smaller token is even, like 2 and 5, catch sorted pairing without the fix.
- Friends at the ends, like 2 and `2n - 1` (so `b + 1 = 2n`), or 1 and `2n`, check the bounds.
- `n = 1`, many small nights, and `n = 5 · 10^4` check the per-night reset and the longest output.

Common mistakes:

- Pairing the rest in sorted order without checking that pairs are real neighbours.
- Forgetting that the friends' team must be coprime.
- Forgetting the parity count.
- Ignoring the friends.
- Assuming `x < y`.
- Naming your own function `gcd` in C++ with `using namespace std`.

Related problems in this chapter: `palindrome-from-letter-counts` (pairs and a parity invariant), `zero-sum-distinct-values` (pairs that cancel and 1 fix-up group), and `array-with-mex-k` (fill the rest with a value that cannot break the rule).

Interview follow-ups:

- **What if the tokens are `l, l + 1, ..., r` with `r - l + 1` even, and no friends?** Pair neighbours `l, l + 1`, and so on. It always works, even for `l` and `r` up to `10^18`, since `gcd(k, k + 1) = 1` for every `k`.
- **What if 2 teams are fixed?** Then the parity count needs both fixed teams to be "odd + even", and the free blocks can be up to 5. With several odd blocks, you need several bridge teams, and token 1 can only be used once; the rule gets harder. Try small cases with the brute force.
- **What if every team must have gcd exactly 2?** Then every token must be even, which fails as soon as 1 is present.
- **What if a team needs `gcd > 1` instead?** Then token 1 can never be placed, so the answer is always `-1` when token 1 exists.
- **How many splits are there?** Counting coprime perfect matchings is a hard problem in general; the construction only needs 1.

**Revision card:** `gcd(k, k + 1) = 1`; 2 evens are never coprime; `-1` if gcd(x, y) > 1 or both odd; if `min(x, y)` is even, team `1` with `max(x, y) + 1`; pair the rest in increasing order.

**When a fixed piece breaks a neat pattern, count what it leaves behind: the parity of the pieces tells you both when the answer is `-1` and where the single repair must go.**
