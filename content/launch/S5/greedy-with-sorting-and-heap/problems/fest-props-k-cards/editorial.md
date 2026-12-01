## Problem

**Prop `i` costs `p[i]`, or `c[i]` with one of `k` discount cards (one card per prop, each card once). With `M` rupees, print the largest number of different props Ananya can buy.**

```text
Input          Output
1              5
6 2 28
4 1
5 4
8 4
8 5
9 5
3 1
```

One best plan buys five props for 21 rupees: the first prop with a card (1), the prop `3 1` at full price (3), the prop `5 4` at full price (5), the `8 4` prop with a card (4) and the `8 5` prop at full price (8). The sixth prop, `9 5`, would cost 9, or 5 with a card plus a card taken back from another prop: at least 8 more, and only 7 rupees are left.

## Understand The Problem

Let's not jump to code. Two decisions are tangled here: **which** props to buy, and **which** of them get the cards. A card is worth the most on a prop where `p - c` is large, but only if that prop is cheap enough to be bought at all. And we only care about the **count** of props, so cheap props come first. A plan that fixes the cards in advance will be wrong for some budget. We will build the plan one prop at a time, and allow ourselves to **move a card** from one prop to another when that is the cheapest way to fit one more prop.

> **Note:** In an interview, when the goal is "the most items within a budget", first ask: is the cheapest way to buy `x + 1` items always the cheapest way to buy `x` items plus one small change? If yes, a greedy that adds one item at a time, with the right options in heaps, is usually the answer.

Let's break the statement into its **key parts**:

- There are `n` props. Prop `i` has a full price `p[i]` and a card price `c[i] ≤ p[i]`.
- There are `k` cards. A card makes one prop cost `c[i]`; each card works once; a prop takes at most one card.
- We buy each prop **at most once**, and spend at most `M`.
- We maximise the **number** of props, not the money saved.
- Cards may stay unused. `k` can be 0.
- Sums of prices reach about `5·10^4 · 10^6 = 5·10^10`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def most_props(full, card, k, budget):
    # full[i], card[i]: the two prices of prop i
    # k: the number of cards; budget: M
    # return: the largest number of props that fit in the budget
    ...
```

We don't know the body yet. But we know it takes one trip and returns one count.

### Questions about the input

- Can `c[i]` equal `p[i]`? **Yes.** Then a card is useless on that prop.
- Can `k` be 0? **Yes.** Then it is "buy the cheapest props first".
- Can `k` be `n`? **Yes.** Then every prop could take a card, and the answer is "buy the cheapest card prices first".
- Can `M` be 0? **Yes.** Then the answer is 0, because every price is at least 1.

### Questions about the answer

- Is it the number of props, or the money saved? **The number.** Two plans with the same count are equally good, whatever they cost.
- Can the answer be `n`? **Yes**, when everything fits.
- Do we print the plan? **No.** Only the count.

### Questions about the size

- How many props? Up to `5·10^4` in a trip, and over the whole file.
- How many cards? Up to `n`. So anything with `n · n · k` steps is out of the question.

### Questions about the cards

- Must a card be used if it helps a little? **No.** Cards are optional; a card left in the pocket costs nothing.
- Can a card be moved after a prop is bought? In the shop, no. In our **computation**, yes: we may change our mind about which prop got a card, as long as the final plan is one Ananya could have paid at the counter. Only the final plan and its total matter.
- Does a card ever make a prop more expensive? **No**, because `c[i] ≤ p[i]`. At worst it saves nothing.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
props (p c): (10 3), (1 1)    k = 1, M = 4
card on the cheapest card price (1 1): pay 1, then 10 for the other  ->  1 prop
card on (10 3): pay 3, then 1 for (1 1)                              ->  2 props
```

**Why this example?** "Give the cards to the props with the cheapest card prices" sounds natural, but here the cheapest card price belongs to a prop that costs 1 anyway: the card saves nothing. The card belongs on the 10-rupee prop, where it saves 7.

```text
props (p c): (10 3), (7 1)    k = 1, M = 1
card on the biggest saving (10 3): pay 3 > 1               ->  0 props
card on (7 1): pay 1                                        ->  1 prop
```

**Why this example?** The opposite rule, "give the cards to the biggest savings", also fails. The 10-rupee prop saves the most, 7, but it still costs 3, more than the whole budget. A smaller saving on a prop that becomes cheap enough is worth more.

```text
props (p c): (3 2), (6 2)     k = 1, M = 7
greedy step 1: cheapest option is (3 2) with the card: pay 2, budget 5
greedy step 2 without take-back: (6 2) costs 6 > 5         ->  1 prop
best: card on (6 2), full price for (3 2): 2 + 3 = 5         ->  2 props
```

**Why this example?** Even a step-by-step greedy that uses each card on "the cheapest next purchase" fails if a card can never move. The first step is right to use the card on `(3 2)`: one prop for 2 is the cheapest single purchase. But for two props, the card should be on `(6 2)`. Moving the card costs `3 - 2 = 1` (the first prop now pays full price), and then `(6 2)` costs only 2: `1 + 2 = 3 ≤ 5`.

We will use the first sample for the hand run: it uses both cards early, then buys at full price, then takes a card back, and finally stops when nothing fits.

Some observations:

- For a fixed set of props, the cards should go to the props with the **largest savings** `p - c` in that set. That part is easy.
- The hard part is the set. For each count `x`, call `best(x)` the least money needed to buy some `x` props. The answer is the largest `x` with `best(x) ≤ M`.
- `best(x)` grows with `x`: one more prop never costs less than nothing.
- The cheapest plan for `x + 1` props can always be reached from a cheapest plan for `x` props by **one small change**: add one prop at full price; or add one prop with a free card; or add one prop with a card that is taken back from another prop, which then pays full price.

### Brute force

The first correct idea tries every way to handle each prop: skip it, buy it at full price, or buy it with a card. That is `3^n` plans, filtered by "at most `k` cards" and "cost at most `M`". It is fine for 7 props and hopeless beyond 15.

A better correct idea is **dynamic programming**. Let `cost[j][u]` be the least money to buy exactly `j` props using exactly `u` cards, among the props seen so far. Each new prop can be skipped, bought at full price (`j + 1`, same `u`), or bought with a card (`j + 1`, `u + 1`):

```python
for i in range(n):
    for j in range(i, -1, -1):
        for u in range(k, -1, -1):
            cost[j + 1][u] = min(cost[j + 1][u], cost[j][u] + full[i])
            if u + 1 <= k:
                cost[j + 1][u + 1] = min(cost[j + 1][u + 1], cost[j][u] + card[i])
answer = largest j with some cost[j][u] <= budget
```

It is exactly right, and our `brute.py` uses it. But the table has `n · k` cells and each prop updates all of them: `n · n · k` steps. With `5·10^4` props and even a handful of cards, that is billions of steps. This is the slow idea of this problem; the anti tests use large trips with small `k`, where it runs out of time.

Let's run the DP on the third example, props `(3 2)` and `(6 2)` with `k = 1`, to see what it stores:

```text
after prop (3 2):   cost[1][0] = 3   cost[1][1] = 2
after prop (6 2):   cost[1][0] = 3   cost[1][1] = 2
                    cost[2][0] = 9   cost[2][1] = min(3 + 2, 2 + 6) = 5
```

With `M = 7`, two props fit (`cost[2][1] = 5`). The table found the plan "full price for `(3 2)`, card for `(6 2)`" by trying both, which is exactly the plan the simple greedy missed.

For the first sample, the DP gives the least money for each count of props:

```text
props x:     0   1   2   3   4   5   6
best(x):     0   1   2   7   13  21  29
```

With `M = 28`, five props fit (21) and six do not (29). Notice the gaps between neighbours: 1, 1, 5, 6, 8, 8. They never go down. Each extra prop costs at least as much as the one before, which is the shape that makes a "one more prop at a time" greedy possible. Our greedy will produce exactly these totals, step by step: 1, 2, 7, 13 and 21.

### Optimal

We buy props one at a time, always taking the **cheapest way to own one more prop**. There are only two kinds of moves:

- **A: buy at full price.** The cheapest prop not yet bought, at `p[i]`.
- **B: buy with a card.** The cheapest card price among props not yet bought, `c[i]`, **plus the price of getting a card**. While some card is unused, getting one costs 0. When all cards are in use, getting one means taking it back from a prop `j` that holds a card: that prop now pays full price, which costs `p[j] - c[j]` more. The cheapest such `j` is the one with the smallest saving.

So we keep three min-heaps:

- `by_full`: props not yet bought, by full price;
- `by_card`: props not yet bought, by card price;
- `free_card`: the price of getting a card. It starts with `k` zeros, one per unused card. When a prop `i` takes a card, we pop the cheapest entry (the card we used) and push `p[i] - c[i]` (the price of taking this card back later).

Each step compares `A = by_full.top` with `B = by_card.top + free_card.top` and takes the cheaper, if it fits in the budget:

```python
while True:
    # skip props already bought at the top of both heaps (lazy deletion)
    full_cost = by_full[0][0]
    card_cost = by_card[0][0] + free_card[0] if free_card else None
    if card_cost is not None and card_cost < full_cost:
        if card_cost > budget:
            break
        budget -= card_cost
        price, i = heapq.heappop(by_card)
        swap = heapq.heapreplace(free_card, full[i] - card[i])
        bought[i] = True
    else:
        if full_cost > budget:
            break
        budget -= full_cost
        price, i = heapq.heappop(by_full)
        bought[i] = True
    count += 1
```

Notice what the take-back really does. When move B uses a `free_card` entry worth `p[j] - c[j] > 0`, we never touch prop `j` in the code. We only charge the difference and remove the entry. Prop `j` is still bought; its price in the plan has silently changed from `c[j]` to `p[j]`, and the money for that is exactly what we just paid. This is a **regret greedy**: every card use leaves behind a ticket, "you may take this card back for `p - c`", and the heap offers the cheapest ticket when a card is needed again.

**Why take the card back from the prop with the smallest saving?** Taking a card from prop `j` costs `p[j] - c[j]`, the saving that `j` loses. Among all props that hold a card, the one with the smallest saving is the cheapest to move. Any other choice would pay more for the same result: one card freed. That is why `free_card` is a min-heap of savings, and why a free card (saving 0) is always used before any take-back.

**Why can we stop at the first step that does not fit?** Each step finds the cheapest way to go from `x` props to `x + 1`. If even that does not fit in the money left, then no plan with `x + 1` props fits, and plans with more props cost even more. So the count is final.

Let's run it by hand on the first sample: `k = 2`, `M = 28`, props numbered 0 to 5: `(4 1)`, `(5 4)`, `(8 4)`, `(8 5)`, `(9 5)`, `(3 1)`.

```text
step  A (full)   B (card + get a card)     choice              budget  free_card after
1     3 (#5)     1 (#0) + 0 = 1            B: #0 with card      27      0 3
2     3 (#5)     1 (#5) + 0 = 1            B: #5 with card      26      2 3
3     5 (#1)     4 (#1) + 2 = 6            A: #1 at full price  21      2 3
4     8 (#2)     4 (#2) + 2 = 6            B: #2, take back #5  15      3 4
5     8 (#3)     5 (#3) + 3 = 8            A: #3 (tie: full)    7       3 4
6     9 (#4)     5 (#4) + 3 = 8            8 > 7: stop
```

In step 3, the tops of `by_full` were props #5 and #0, both already bought, so lazy deletion threw them away before prop #1 at 5 came to the top.

Five props. Read the steps slowly:

- Steps 1 and 2 use both free cards on the two cheapest card prices, props #0 and #5. Each leaves a take-back ticket: `4 - 1 = 3` for #0 and `3 - 1 = 2` for #5.
- Step 3: the cheapest full price left is prop #1 at 5. A card move would cost `4 + 2 = 6`. Full price wins.
- Step 4: prop #2 costs 8 at full price, but only 4 with a card, and taking the card back from #5 costs 2: `6 < 8`. So #5 quietly goes to full price (3 instead of 1), and #2 gets its card.
- Step 5: prop #3 costs 8 either way (`5 + 3`). On a tie we take the full price, which keeps the cards where they are.
- Step 6: the last prop needs 8 at least, and 7 rupees are left. Stop.

The money spent is `1 + 1 + 5 + 6 + 8 = 21`, and the final plan is the one in the Problem section.

Now the three examples from before:

```text
(10 3), (1 1), k = 1, M = 4
step 1: A = 1 (1 1), B = 1 (1 1) + 0 = 1: tie, A        budget 3
step 2: A = 10, B = 3 (10 3) + 0 = 3: B                  budget 0     ->  2

(10 3), (7 1), k = 1, M = 1
step 1: A = 7, B = 1 (7 1) + 0 = 1: B                    budget 0     ->  1

(3 2), (6 2), k = 1, M = 7
step 1: A = 3, B = 2 (3 2) + 0 = 2: B                    budget 5, free_card: 1
step 2: A = 6, B = 2 (6 2) + 1 = 3: B (take back)         budget 2     ->  2
```

In the first one the tie rule matters a little: taking `(1 1)` at full price keeps the card for `(10 3)`. If we had used the card on `(1 1)`, step 2 would have cost `3 + (1 - 1) = 3` anyway, because taking that card back is free: the saving was 0. Either way the answer is 2.

These three trips, with a fourth one where the budget is 0, make up the second sample. In the fourth trip, `k = 0` and `M = 0`: the cheapest move costs at least 1, which is more than 0, so the loop stops at once and prints 0.

### A second trip by hand

One more trip, with one card: props `(2 2)`, `(9 3)`, `(6 5)`, `(12 4)` and `M = 20`.

```text
step  A (full)   B (card + get a card)   choice                  budget
1     2 (2 2)    2 (2 2) + 0 = 2         tie: A, full price        18
2     6 (6 5)    3 (9 3) + 0 = 3         B: card on (9 3)          15
3     6 (6 5)    4 (12 4) + 6 = 10       A: (6 5) at full price    9
4     12 (12 4)  4 (12 4) + 6 = 10       10 > 9: stop
```

Three props. Step 3 is worth a second look: the card could move from `(9 3)` to `(12 4)`, but that costs the saving of `(9 3)`, which is 6, so move B costs `4 + 6 = 10`, more than buying `(6 5)` outright. In step 4 the same move B, at 10, is the cheapest way to get a fourth prop, but only 9 rupees are left. Can we check that four props really do not fit? The cheapest four-prop plan puts the card on `(12 4)`: `2 + 9 + 6 + 4 = 21 > 20`. So 3 is right.

### The heaps after each step

It helps to see all three heaps at once. Here they are after each step of the first sample (bought props are shown in brackets: they are still inside the heap until they reach the top and are thrown away).

```text
after   by_full (price#prop)            by_card (price#prop)            free_card
start   3#5 4#0 5#1 8#2 8#3 9#4         1#0 1#5 4#1 4#2 5#3 5#4         0 0
1       3#5 [4#0] 5#1 8#2 8#3 9#4       1#5 4#1 4#2 5#3 5#4             0 3
2       [3#5] [4#0] 5#1 8#2 8#3 9#4     4#1 4#2 5#3 5#4                 2 3
3       8#2 8#3 9#4                     [4#1] 4#2 5#3 5#4               2 3
4       [8#2] 8#3 9#4                   5#3 5#4                         3 4
5       9#4                             [5#3] 5#4                       3 4
```

Two things stand out. First, `free_card` always has exactly two entries, one per card, and they only grow: 0, then the savings 3 and 2, then 3 and 4. Second, a prop bought through one heap stays in the other until it reaches the top, and then the `bought` check throws it away. That is the lazy deletion at work.

### Lazy deletion with two heaps

Every prop has two entries, one in `by_full` and one in `by_card`. When we buy a prop, we pop it from **one** of them. Its entry in the other heap is now stale. Searching for it to delete it would take `O(n)` time in a plain binary heap. Instead, before each step we look at the tops of both heaps and pop any prop that is already bought. Each stale entry is popped once, so the extra work over the whole trip is at most `n` pops. Forgetting this check is easy, and it shows up as a prop being "bought" twice, which can make the count too large.

### Ties between the two moves

When move A and move B cost the same, does it matter which one we take? For the count, no: both give one more prop for the same money, and the proof works with either. We prefer move A on a tie, with a strict `<` for move B, because it leaves the cards where they are. A card that stays free is worth 0 to take later, while a card spent on a tie would leave behind a take-back ticket. In step 5 of the sample, `8 = 5 + 3`, and the full-price move keeps both cards on props #0 and #2, which save at least as much as #3 would.

### Where this idea comes from

This is the same move you saw in the lesson's regret problems and in the nets problem of this chapter: a choice that uses a scarce resource leaves behind a **ticket** that says what it would cost to give the resource back. Here the resource is a card and the ticket is the saving `p - c`. Every time the greedy needs a card, it compares "take a free one" (ticket 0) with "take one back" (the smallest saving), and the heap answers in `O(log n)`. Once you see the pattern, you can spot it in many shopping and scheduling problems: limited coupons, limited fast lanes, limited machine upgrades.

### Why the greedy is right

Here is the idea of the proof, in the same style as the other regret greedies of this chapter.

**Fixed set, fixed cards.** For any set of props, the cheapest way to pay for it puts the cards on the props with the largest savings `p - c` in the set. If a card were on a prop with a smaller saving while a prop with a bigger saving paid full price, swapping the card would only lower the cost.

**From `x` to `x + 1`.** Take a cheapest plan `A` for `x` props and a cheapest plan `B` for `x + 1` props. Compare them prop by prop. One can show, by the same kind of exchange as in the nets problem, that `B` can be chosen so that it differs from `A` by one of the three small changes: one new prop at full price, one new prop with a free card, or one new prop with a card taken back from a prop of `A` (which then pays full price). Any other difference could be swapped away without making `A` or `B` more expensive, because each of them is already the cheapest for its size.

**The heaps hold exactly those changes.** Move A is the cheapest "new prop at full price". Move B is the cheapest "new prop with a card", where the card comes either free or from the prop with the smallest saving. So each step goes from a cheapest `x`-plan to a cheapest `(x + 1)`-plan.

You can watch the claim on the first sample. The DP says the least money for 1 to 6 props is 1, 2, 7, 13, 21 and 29. The greedy's running total after each step is 1, 2, 7, 13 and 21, and its sixth move would cost 8, for 29. Every total matches. Look at the change from 4 props to 5: the cheapest 4-prop plan is #0 and #2 with cards and #5 and #1 at full price (13), and the cheapest 5-prop plan adds #3 at full price (21). From 3 props to 4, the change is the take-back: #2 joins with a card and #5 moves to full price. Each step is one of the three small changes, never more.

We also checked the greedy against an exhaustive search over all `3^n` plans on 6000 random trips with up to 7 props, and against the DP. They agree on every trip. The three wrong rules from the examples each fail within a few hundred trips.

> **Note:** The take-back ticket is priced at `p[j] - c[j]`, the **saving** of the prop that loses the card, not at its full price. The prop is already paid for; only the difference is new money. Pushing `p[j]` instead would make every card move look far too expensive.

### More wrong turns

**No take-back.** Two heaps and a counter of cards left: each step takes the cheaper of "cheapest full price" and "cheapest card price" while cards are left. It is the most common attempt, and it fails on `(3 2), (6 2)` with `k = 1`, `M = 7`: 1 prop instead of 2.

**Cards decided in advance.** Both "cheapest card prices" and "biggest savings" decide the cards before looking at the budget. Each fails on one of the two small examples above. In general, the right owners of the cards depend on how many props the budget allows, so no fixed rule can be right for every budget.

**The DP over props and cards.** Correct, and the best check on small tests. On large trips it is `n · n · k` steps.

**Forgetting lazy deletion.** A prop sits in both `by_full` and `by_card`. When it is bought through one heap, its entry in the other heap stays. Without the `bought` check, the code can buy the same prop twice.

**32-bit money.** The budget and the sums of prices pass `2^31`.

**Taking the card back from the wrong prop.** A version that does have take-backs can still pick the wrong prop to take from: for example the prop with the **largest** full price, "because it is the most expensive one". But what we pay for a take-back is the saving `p - c` of that prop, not its price. In the sample at step 4, the cards sit on #0 (saving 3) and #5 (saving 2). Taking from #5 costs 2; taking from #0 would cost 3, and move B would be `4 + 3 = 7` instead of 6. The count happens to survive here, but on tighter budgets one rupee decides whether the next prop fits, and the wrong choice loses it. The min-heap of savings always picks the cheapest card to free.

How should you test a greedy like this? First, the brute force: the `3^n` search is only a few lines and is the most trustworthy check. Then the DP, which reaches 20 or 30 props. Generate trips with small prices (1 to 10) so that ties happen, with every `k` from 0 to `n`, and with budgets from 0 to the sum of the full prices. Compare the counts. Then try each wrong rule from this editorial against the same trips: if your tests do not catch them, your tests are too gentle.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `free_card` start with exactly `k` zeros? Yes. With `k = 0` it is empty, and move B is never possible.
- Before reading a top, do we skip props that are already bought, in **both** prop heaps? Yes.
- In move B, do we replace the top of `free_card` with `p[i] - c[i]` (pop the used card's price, push the new take-back price)? Yes.
- Do we compare with a strict `<`, so that a tie goes to the full price? Either choice gives the same count, but the strict comparison keeps cards free when nothing is gained.
- Do we stop at the first move that does not fit? Yes.
- Are the budget and the prices 64-bit? Yes.

[[code-tabs]]

C has no priority queue, so the C version writes one small min-heap type and uses it three times. The JavaScript version does the same with a tiny class; all sums stay below `2^53`, so plain `Number` values are exact. In Java the prop heaps hold `long[] {price, index}` pairs.

Read the code in the same order as the hand run. First the clean-up of both prop heaps. Then the two candidate costs, `full_cost` and `card_cost`, where `card_cost` exists only while `free_card` is not empty (that is, `k > 0`). Then one purchase, and only one, per pass of the loop. The `break` statements are the only way out besides running out of props, and each of them happens exactly when the cheapest next move no longer fits.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is one purchase, either at full price or with a card, and a card frame shows what the card cost to get: 0 for a free card, or the saving of the prop it was taken from.

[[visual:props-dry-run]]

When you read the frames, check two numbers on each card frame: the card price of the new prop, and the `swap` value, the price paid to get the card. Step 4 is the one with `swap = 2`: the card is taken back from the prop `3 1`.

### What is the time complexity?

Each step buys one prop and pops it from one prop heap; stale entries are popped from the other heap later, once each. `free_card` gets one pop and one push per card move. So there are `O(n)` heap operations in all, and the time complexity is `O(n log n)` per trip, `O(N log N)` over the file with `N ≤ 5·10^4`.

### What is the space complexity?

Three heaps of at most `n` entries each and the `bought` array: `O(n)`.

### Interesting observations

- The answer never needs to know which prop finally holds which card. The money paid is right because every take-back is charged at the moment it happens.
- The final holders of the cards are always props with the largest savings among the props bought (up to ties), which matches the "fixed set, fixed cards" rule from the proof. The greedy reaches that placement without ever planning it.
- `free_card` always holds exactly `k` entries: zeros for unused cards and savings `p - c` for cards in use. Its top is the cheapest card to get.
- The money spent after `x` steps is exactly `best(x)`, the least money for `x` props. So one run also gives `best(1), best(2), ...` for every count, and answers the question for **every** budget at once.
- With `k = 0` the method is "sort by full price and buy the cheapest first". With `k ≥ n` and every card price below every full price, it is "sort by card price and buy the cheapest first". The heaps join the two simple cases.
- A take-back never makes a bought prop disappear; it only changes how it is paid for. The count goes up by exactly 1 per step.
- The total money after each step never jumps by less than the step before: 1, 1, 5, 6, 8 in the sample. If you print these gaps and see one go down, the code has a bug.
- If all card prices are equal to the full prices, move B never wins a strict comparison, and the greedy is "cheapest full price first", as it should be.
- While fewer props are bought than there are cards, `free_card` still has a 0 on top, so move B is just "cheapest card price". Take-backs can only start once every card is in use.

### A step that looks wrong but is right

In step 4 of the sample, the greedy takes the card away from prop `3 1`, which "loses" a saving of 2, to put it on `8 4`, which "gains" a saving of 4. Looked at on its own, that is a net gain of 2, and it is also how a careful human would plan: the card should go where it saves the most among the props we buy. The greedy did not plan that; it simply saw that "one more prop" was cheapest this way, `4 + 2 = 6`, against 8 at full price. The proof says that these two views always agree.

### Common mistakes

- Cards to the cheapest card prices, decided once: `(10 3), (1 1)`, `k = 1`, `M = 4` gives 1, not 2.
- Cards to the biggest savings, decided once: `(10 3), (7 1)`, `k = 1`, `M = 1` gives 0, not 1.
- No take-back: `(3 2), (6 2)`, `k = 1`, `M = 7` gives 1, not 2.
- Pricing the take-back at the full price `p[j]` instead of the saving `p[j] - c[j]`.
- Forgetting to skip bought props in the second heap: the same prop is bought twice.
- Starting `free_card` empty and pushing only after a card is used: then the first card can never be used.
- The `n · n · k` DP on large trips.
- 32-bit sums.
- Comparing move B against the budget before comparing it with move A: the code may stop although move A would still fit.
- Resetting the heaps but not the `bought` array between trips, so a prop index from an earlier trip blocks a prop of this one.

### How the tests catch each mistake

Trips where half the props are cheap anyway (card price equal to full price) and the other half save a lot catch "cards to the cheapest card prices". Trips with a few very expensive props that save a lot, next to many cheap props that save a little, catch "cards to the biggest savings". Trips where props with tiny savings have the lowest card prices, and props that really need a card come later, force a take-back, which catches the version without it. Large trips with prices near `10^6` push the money past `2^31`. And large trips with a few cards stop the DP.

### Edge cases our tests check

`M = 0`; `k = 0`; `k = n`; every card price equal to its full price (cards useless); a single prop that fits and one that does not; everything fits; nothing fits; ties between the two moves; prices near `10^6` with budgets near `5·10^10`; and thousands of small trips in one file, which also checks that every heap and the `bought` array start fresh for each trip.

### Interview follow-ups

- "Answer for many budgets `M`." Run the greedy once with an unlimited budget and record the money spent after each step; then each budget is a binary search on that list.
- "Each card has its own discount: card `j` takes `d[j]` rupees off." Now cards are different, and the take-back has to know which card is moved; the problem is a matching between cards and props, and a simple heap is no longer enough.
- "Maximise the money saved, buying all `n` props." Then it is just "cards to the `k` biggest savings", the rule that failed above, because the set of props is fixed.
- "Each prop can take up to two cards." The take-back gets two levels, and the heaps need one more kind of ticket. Check any such extension against the DP before you trust it.
- "Print the plan." Keep, with each `free_card` entry, the prop it belongs to; when it is popped by a take-back, mark that prop as "full price".
- "Props come in two copies each, and Ananya may buy both." Treat each copy as its own prop; nothing else changes.
- "There is also a fixed entry fee to the market." Subtract it from the budget first; the greedy itself does not change.
- "A card only works on props whose full price is at least 100 rupees." Put only those props into `by_card`; every other prop can still be bought at full price through `by_full`, and the take-back logic is unchanged.

**Reflection: when a scarce discount must be placed before you know how far the budget will go, place it on the cheapest next purchase and leave a ticket priced at the saving it gives; when the discount is needed again, the heap of tickets says which earlier choice is cheapest to undo.**
