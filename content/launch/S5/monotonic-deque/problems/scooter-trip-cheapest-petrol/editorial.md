## Problem

**A pump stands at every km mark `0 .. n - 1`, the pump at km `t` sells at `c[t]` a litre, the scooter burns 1 litre per km, the tank holds `k` litres, and the trip starts with an empty tank. Print the smallest total cost to reach km `n`.**

```text
Input          Output
6 2            17
5 3 4 6 1 7
```

With a 2-litre tank, one good plan is: 1 litre at km 0 (5), 2 litres at km 1 (3 each), 1 litre at km 2 (4), nothing at km 3, and 2 litres at km 4 (1 each). That is `5 + 3 + 3 + 4 + 1 + 1 = 17`, and no plan is cheaper.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, a problem about "how much to buy at each stop" often hides a simpler question about **each unit** you use. Instead of planning the tank, ask: "this one litre, burnt on this one km, where could it have come from?" Small units are easier to reason about than a whole plan.

Let's break the statement into its **key parts**:

- There are `n` km to ride, from km 0 to km `n`. The km from `t` to `t + 1` burns exactly **one litre**.
- There is a pump at the **start** of every km, at marks `0` to `n - 1`. There is no pump needed at km `n`.
- The tank never holds more than **`k` litres**.
- The tank is **empty** at km 0, so the first litre must be bought at km 0.
- We may buy any whole number of litres at a pump. We want the **smallest total cost**.
- Up to `100000` km and prices up to `100000`. The total can reach `10^10`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long cheapestTrip(const vector<long long>& c, int k);  // smallest total cost
```

### Questions about the input

- Can `k` be 1? **Yes.** Then she must buy exactly 1 litre at every pump, and the answer is the sum of all prices.
- Can `k` be larger than `n`? **Yes.** Then the tank never limits her, and each litre can come from the cheapest pump so far.
- Can prices repeat? **Yes.** That does not matter for the total.
- Must the tank be empty at the end? **No**, but leftover petrol is wasted money, so the best plan never has any.

### Questions about the output

- One number? **Yes**, the total.
- Does it fit in 32 bits? **No.** With `k = 1`, `100000` km at `100000` a litre is `10^10`.

### Questions about the speed

- How many km? **Up to `100000`.**
- Can we try all plans? **No.** The number of ways to split the litres between pumps is huge.
- Can each km look back over `k` pumps? **No.** With `n = 100000` and `k = 50000` that is about `5 · 10^9` steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 2, c = 5 3 4 6 1 7   ->  17
```

**Why this example?** It is the first sample. The pump at km 1 is cheap, but the tank holds only 2 litres, so its petrol can cover km 1 and km 2 and no more. Km 3 must use petrol from km 2 or km 3. A plan that "fills up at the cheapest pump so far" for every km pays 3 for km 3 too and gets 16, which is not possible.

```text
k = 5, c = 4 2 9   ->  8
```

**Why this example?** It is the second sample. The tank is bigger than the whole trip. The first litre must be bought at km 0 for 4, because the tank is empty. After that, the pump at km 1 is cheaper than anything later, so both remaining litres come from it. The pump at km 2 is never used.

```text
k = 2, c = 1 9 9 9 9   ->  29
```

**Why this example?** A very cheap pump at the start is tempting, but 2 litres is all it can give, for km 0 and km 1. Every later km must buy at 9. The answer is `1 + 1 + 9 + 9 + 9 = 29`. Allowing one litre too many, as if petrol could travel `k + 1` km, gives `1 + 1 + 1 + 9 + 9 = 21`.

### One litre at a time

Let's call the litre burnt on the km from `t` to `t + 1` "**litre `t`**". Where can litre `t` be bought?

- It must be bought at a pump **at or before** km `t`, or the scooter is dry on that km.
- It cannot be bought **too early**. Let's see why.

All litres are the same petrol, so it does not matter which drop is burnt when. We can pretend the tank is a **queue**: litres are burnt in the order they were bought. That changes nothing about the cost.

Now say litre `t` was bought at pump `s`. Right after buying at `s`, the tank holds every litre that is bought but not yet burnt. With the queue order, that includes litre `s` (we are at km `s`, it is not burnt yet), litre `s + 1`, ..., up to litre `t`: each of those was bought no later than litre `t`, so each is already in the tank. That is at least `t - s + 1` litres. The tank holds at most `k`, so `t - s + 1 <= k`, that is, **`s >= t - k + 1`**.

So litre `t` can only come from a pump in the window **`t - k + 1 .. t`** (and not before km 0). Whatever plan she follows, she pays at least the **lowest price in that window** for litre `t`.

### The lower bound can always be reached

Now the other way round. Plan: buy litre `t` at the **cheapest** pump `s(t)` in its window, for every `t`. Is that plan legal?

- Litre `t` is bought at `s(t) <= t`, so it is in the tank before km `t` is ridden. The scooter never runs dry.
- Right after buying at pump `s`, which litres are in the tank? Litres `t >= s` (not burnt yet) with `s(t) <= s` (already bought). Since `s(t) >= t - k + 1`, we get `t <= s(t) + k - 1 <= s + k - 1`. So only litres `s .. s + k - 1` can be in the tank: at most `k`. The tank never overflows.

So the cheapest trip costs exactly:

```text
answer = sum over t = 0 .. n - 1 of  min(c[max(0, t - k + 1) .. t])
```

Some observations:

- The answer is a **sum of window minimums**: one window of size `k` (or shorter at the start) for every km.
- As `t` grows by one, the window slides right by one: pump `t` joins, pump `t - k` leaves.
- That is the lesson's **sliding window minimum**, with one addition per step.
- The tank size `k` is the window size. Getting `k` exactly right, not `k + 1`, is the whole difficulty of the formula.

### Brute force

The formula already gives a correct slow program: for every km, scan its window.

```python
total = 0
for t in range(n):
    total += min(c[max(0, t - k + 1):t + 1])
print(total)
```

It is `O(n · k)`: about `5 · 10^9` steps for `n = 100000` and `k = 50000`. Our anti tests have exactly such sizes, with rising prices, so that the cheapest pump is always far back.

To check the formula itself on small tests, we use a different brute force that knows nothing about windows: a DP over "km and litres in the tank". At every pump it tries every amount to buy, and it keeps the cheapest cost for each tank level. It is slow, `O(n · k)` with a small trick, but it follows the rules of the statement directly, so when both programs agree on hundreds of small tests, we can trust the formula.

### Optimal

We keep a **deque of pumps** whose prices **rise** from front to back. For each km `t`:

1. **Pop from the back** while `c[back] >= c[t]`. A pump that is not cheaper than pump `t` and is older can never be the cheapest again.
2. **Push `t`**.
3. **Drop the front** if it is `<= t - k`: its petrol cannot reach km `t`.
4. **Pay** `c[front]` for litre `t`.

```python
def cheapest_trip(c, k):
    total = 0
    dq = deque()
    for t in range(len(c)):
        while dq and c[dq[-1]] >= c[t]:
            dq.pop()
        dq.append(t)
        if dq[0] <= t - k:
            dq.popleft()
        total += c[dq[0]]
    return total
```

Let's run it by hand on the first sample, from index 0, with `k = 2`:

```text
t  c[t]  pops at back   deque after push  front old?    pay   total
0  5     -              [0]               no            5     5
1  3     0 (5 >= 3)     [1]               no            3     8
2  4     -              [1, 2]            no            3     11
3  6     -              [1, 2, 3]         1 <= 1: drop  4     15
4  1     3, 2           [4]               no            1     16
5  7     -              [4, 5]            no            1     17
```

The answer is 17. Look at row `t = 3`. Pump 1 is the cheapest seen so far, at 3, but it is `3 - 1 = 2` km back. With a 2-litre tank, petrol bought there covers km 1 and km 2 only. So it leaves the front, and km 3 pays 4 at pump 2. Look at row `t = 5`. Pump 4 is 1 km back, so its petrol is still allowed, and km 5 pays 1 even though its own pump asks 7.

> **Note:** The program never decides "how many litres to buy at pump `s`". It only decides, km by km, which pump each litre comes from. The plan can be read back from it: pump `s` sells as many litres as the number of km that paid `c[s]` through it. In the sample: pump 0 sells 1, pump 1 sells 2, pump 2 sells 1, pump 4 sells 2.

Let's also run the second sample, where the tank is bigger than the trip, `k = 5` and prices `4 2 9`:

```text
t  c[t]  pops at back   deque after push  front old?    pay   total
0  4     -              [0]               no            4     4
1  2     0 (4 >= 2)     [1]               no            2     6
2  9     -              [1, 2]            no            2     8
```

No front is ever dropped, because `t - k` is negative for every `t`. Each km pays the cheapest price so far: 4, then 2, then 2 again. Km 0 cannot use the cheaper pump at km 1, because the tank is empty at the start and the scooter has to move first. The formula handles this by itself: the window for km 0 holds only pump 0.

### Wrong turns

A first wrong turn is to forget the tank: "every km pays the lowest price seen so far". On the first sample it pays 3 for km 3 and prints 16. That plan would need to carry 3 litres from km 1, with a 2-litre tank. **Lesson: every limit in the statement must show up somewhere in the formula. Here the tank size is the window size.**

A second wrong turn is an off-by-one in the window: dropping the front only when it is `< t - k`. Then the window is `t - k .. t`, `k + 1` pumps, as if a full tank could also carry the litre for the km after it. On `1 9 9 9 9` with `k = 2` it prints 21 instead of 29. **Lesson: check the window with the smallest tank. With `k = 1`, every km must pay its own pump, so the window must be exactly `t .. t`.**

A third wrong turn is the type of the total. With `k = 1` and prices near `100000`, `100000` km cost almost `10^10`, far past `2147483647`. **Lesson: multiply the largest count by the largest value before you pick `int`.**

A fourth wrong turn is a greedy that plans the tank: "at each pump, fill up if it is the cheapest in sight, else buy just enough to reach a cheaper pump". It can be made correct, but it is easy to get wrong, and proving it takes longer than the window argument. The window view replaces the whole plan with one simple rule per km. **Lesson: when a plan is hard to reason about, look for the smallest unit, here one litre, and ask what each unit can do.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the deque pop from the back with `>=`? Yes. With `>` it is also correct.
- Is the front dropped when it is `<= t - k`? Yes, so the window is exactly `t - k + 1 .. t`.
- Is pump `t` pushed **before** we pay for km `t`? Yes: litre `t` may come from pump `t` itself.
- Is the total 64-bit? Yes.
- Does `k > n` need special care? No. The front is simply never dropped.

A few notes on the languages:

- **C++**: `vector<long long>` for prices and the total, `deque<int>` for pumps.
- **Java**: `long` for the total, an `int[]` deque with `head` and `tail`.
- **Python**: integers never overflow.
- **C**: `long long` and `%lld`.
- **JavaScript**: the total stays below `10^10`, far under `2^53`, so plain numbers are exact.

[[code-tabs]]

After the proof, the code is the lesson's window minimum with a running sum.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each km pushes its own pump, a pump that is a full tank behind leaves the front, and the front's price is paid for that km.

[[visual:scooter-petrol-dry-run]]

### What is the time complexity?

Every pump is pushed once and popped at most once. So the time complexity is **O(n)**.

| version | work per km | worst test |
|---|---|---|
| DP over tank levels | `O(k)` or more | far too slow for large `k` |
| scan the window of `k` pumps | `O(k)` | about `5 · 10^9` steps |
| deque of pumps | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Let's count the anti test with rising prices, `n = 100000` and `k = 50000`. When prices rise, the cheapest pump in each window is the oldest one, so the scan has to look all the way back every time: about `50000` steps for most km, close to `3.75 · 10^9` in total. The deque does at most `100000` pushes and `100000` pops.

### What is the space complexity?

The prices take `O(n)`, and the deque holds at most `min(n, k)` pumps: **O(n)**.

### Why the queue order is allowed

The proof pretended that litres are burnt in the order they are bought. Real petrol mixes, so is that cheating? No. Every litre is the same petrol, and the cost of a plan depends only on how many litres were bought at each pump. The tank level at every moment is also the same whichever litre we call "burnt". So any real plan can be relabelled as a queue plan with the same cost and the same tank levels, and the bound we proved for queue plans holds for every plan. This kind of relabelling is a common proof trick: when items are identical, you may choose the order that makes the argument easy.

### Checking the plan, not only the cost

A cost is easy to trust when you can see the plan behind it. For the first sample, the program's choices give this plan, with the tank level right after each purchase:

```text
km  buy here       tank after buying   burnt on this km   tank after the km
0   1 litre at 5   1                   1                  0
1   2 litres at 3  2                   1                  1
2   1 litre at 4   2                   1                  1
3   nothing        1                   1                  0
4   2 litres at 1  2                   1                  1
5   nothing        1                   1                  0
```

The tank never holds more than 2 litres, it is never empty when a km starts, and it ends empty. The cost is `5 + 6 + 4 + 2 = 17`. Writing a plan like this once, by hand, is the best way to believe the proof. If your own version prints a different number, write its plan too: a tank level above `k` or below 0 shows the bug at once.

### Reading the code once more

Read the loop as four sentences. "The pump here makes every older pump that is not cheaper useless." "I join the list of pumps that can still sell to later km." "A pump that is a full tank behind can no longer sell to this km." "This km's litre comes from the cheapest pump left." Only the third sentence knows about the tank, and only through the number `k`. Everything else is the lesson's window minimum.

### Interesting observations

- With `k = 1`, the answer is the sum of all prices. With `k >= n`, it is the sum of **prefix minimums**: each km pays the cheapest price seen so far.
- The answer never goes up when the tank gets bigger: a bigger window can only have a smaller minimum.
- If prices **fall** along the road, the tank does not matter at all: each km's own pump is the cheapest in its window. Our tests include such roads to make sure the code does not drop pumps that are needed.
- If prices **rise** along the road, the tank matters most: every km wants the oldest pump, and only the tank size stops it.
- The same formula answers "the cheapest way to buy rice for a hostel mess that eats 1 sack a day, with a store room for `k` sacks", or any other "one unit per step, limited storage" problem.

### The tank-level DP, in words

Our brute force does not use the window idea at all, which is why it is a good check. It keeps `best[f]`: the cheapest cost to stand at the current km with `f` litres in the tank, for every `f` from 0 to `k`. At a pump with price `p`, buying is allowed, so `best[f]` becomes the smallest of `best[g] + (f - g) · p` over all `g <= f`. A running minimum makes this one pass over `f`. Then riding one km moves every level down by one: `best[f]` becomes the old `best[f + 1]`, and level 0 cannot ride. After the last km, the answer is the smallest `best[f]`. It is slow, `O(n · k)` with big constants, but every line of it is a rule from the statement.

### How our anti tests are built

The window scan is slow only when it has to look far back. Rising prices force that: the cheapest pump in every window is the oldest one, `k` steps back. So two anti tests have rising or random prices with `k` of 50000 and 60000. A test with `k = 1` and every price `100000` pushes the total to `10^10` against an `int`. A test with a few very cheap pumps far apart catches a window that is one pump too wide, because the cheap price then leaks into one extra km after every cheap pump.

### How to test your own code

Before you submit, try these small cases by hand:

- `6 2` with `5 3 4 6 1 7`: must print `17`. Forgetting the tank gives 16.
- `5 2` with `1 9 9 9 9`: must print `29`. A window of `k + 1` gives 21.
- `5 1` with `3 1 4 1 5`: must print `14`, the sum.
- `3 5` with `4 2 9`: must print `8`. The tank is bigger than the trip.
- A large test with `k = 1` and every price `100000`: must print `10000000000`.

Then compare with the tank-level DP on a few hundred random tests with `n` up to 9, `k` up to 10, and prices from 1 to 9. That DP follows the statement's rules directly, so agreement there checks both your code and the formula.

### Where this shows up for real

Any business that buys a resource used at a steady rate, with limited storage, faces this problem. A hostel mess buys rice that is eaten at one sack a day and can store `k` sacks. A factory buys raw material for a machine that uses one unit an hour, with a small store. A power company stores fuel for a plant with a fixed tank. In each case, prices change from day to day, and the cheapest plan is: each unit you use is paid at the lowest price among the last `k` days. The sliding window minimum turns that rule into a fast program.

### Common mistakes

Most wrong answers here come from the window edges, not from the deque. Test `k = 1` and `k >= n` first: if both are right, the edges are usually right too.

- Ignoring the tank and paying the cheapest price so far for every km.
- Using a window of `k + 1` pumps instead of `k`.
- Paying for km `t` before pushing pump `t`, so its own pump is not allowed.
- An `int` total.
- Trying to simulate the tank level and the amounts to buy, and getting lost in cases.
- Scanning the window for every km: right, but too slow.

### Edge cases our tests check

One km, a 1-litre tank, a tank bigger than the trip, falling prices (the tank does not matter), rising prices (the tank matters most), one cheap pump at the start that can serve only `k` km, cheap pumps far apart, all prices equal, totals of `10^10`, and anti tests with `k = 50000` and `k = 60000` against the window scan.

### Interview follow-ups

- "Also print how many litres to buy at each pump." While computing, add 1 to `bought[front]` for every km. The array is the plan.
- "Priya can buy a bigger tank. Is one more litre of space worth it?" Run the code for `k` and for `k + 1` and compare. The saving can never be negative, because the bigger window can only have a smaller minimum.
- "Pumps are not at every km: pump `i` is at distance `x[i]`." Then each km's window is "pumps between `t - k + 1` and `t`" by distance, not by index. The deque still works with two pointers over the pump list.
- "Each pump sells at most `m[s]` litres." Now the cheapest pump in a window can run out. A pump that is used up must leave from the **middle** of the window, which a deque cannot do. A heap or a balanced tree of pumps with stock left is the natural next tool, and the proof needs more care.
- "Some pumps are closed." A closed pump is never pushed. If some km has an empty window, the trip is impossible: print `-1`.

**Reflection: by looking at one litre at a time, a planning problem became a formula: each km pays the lowest price among the last `k` pumps. The tank size is the window size, and the sliding window minimum adds them all up in O(n).**
