## Problem

**On day `i` a bag of onions costs `price[i]`, and Shinde kaka may buy or sell at most `cap[i]` bags. He starts with no bags and cannot sell what he does not have. Print the largest profit.**

```text
Input          Output
1              15
5
4 2 5 3 7
1 2 2 1 3
```

One best plan: buy 1 bag on day 0 (price 4) and 2 bags on day 1 (price 2), sell 1 bag on day 2 (price 5), buy 1 bag on day 3 (price 3), and sell 3 bags on day 4 (price 7). The money goes `-4 - 4 + 5 - 3 + 21 = 15`. Notice two things: the plan buys on day 0 at 4, which is not a cheap day, and it sells only 1 bag on day 2 although the cap allows 2. Both make sense only once you see the high price of day 4.

## Understand The Problem

Let's not jump to code. Trading problems tempt us to "buy low, sell high" day by day, and with a single bag at a time that is close to right. Here each day has a **cap**, and the best plan depends on caps far in the future: selling 2 bags on day 2 looks good until we learn that day 4 pays 7 and can take 3 bags. We need a method that sells when selling pays, and can still **change its mind** when a better day comes. That is the regret idea of this chapter, with a twist: the tickets now carry **counts of bags**, not single bags.

> **Note:** In an interview, for any "buy and sell over many days" problem, ask three questions before anything else: can you hold more than one unit, can you sell what you do not have, and what is the limit per day. The answers decide between a one-line greedy, a small DP and a heap with undo tickets.

Let's break the statement into its **key parts**:

- There are `n` days. On day `i` the price is `price[i]`, the same for buying and selling.
- On day `i` the bags moved, bought or sold, are **at most `cap[i]`**.
- He starts with **0 bags**, and the stock can never go below 0.
- Storage is free and unlimited. Bags left at the end are worth **nothing**, so a good plan ends with 0 bags.
- Profit = money from sales minus money for purchases. We print the **largest** profit.
- The profit can reach about `5·10^4 · 10^4 · 10^6 = 5·10^14`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def best_profit(price, cap):
    # price[i]: the price of one bag on day i
    # cap[i]: the most bags that can be bought or sold on day i
    # return: the largest profit, starting and ending with no useful stock
    ...
```

We don't know the body yet. But we know it takes one season and returns one number.

### Questions about the input

- Can a price repeat? **Yes.** Trading between two days with the same price earns nothing, so ties do not matter.
- Can `n` be 1? **Yes.** With one day, nothing can be sold after buying: the answer is 0.
- Are the caps at least 1? **Yes**, from 1 to `10^4`.
- How big are the prices? **1 to `10^6`.**

### Questions about the rules

- Can he buy and sell on the same day? **Yes, but it is pointless**: both happen at the same price. So only the **net** change of a day matters, and it must lie between `-cap[i]` and `+cap[i]`.
- Can he sell short (sell first, buy later)? **No.** The stock never goes below 0.
- Must he end with 0 bags? He may keep some, but they are worth nothing, so a best plan never buys a bag it does not sell.

### Questions about the answer

- Can the answer be 0? **Yes**, when prices never rise after any day.
- Can it be negative? **No.** Doing nothing gives 0.
- Do we print the plan? **No.** Only the profit.

### Questions about the stock

- Can the stock grow large? **Yes.** On a long rise with big caps, Shinde kaka may hold thousands of bags at once. Our method never stores the stock itself, only tickets, so this costs nothing.
- Is there a cost for holding bags? **No.** That is why a bag bought on day 0 can wait until day 4 at no extra cost.
- If he holds bags at the end, is the profit lower? The money spent on them is already counted, and they bring nothing back. So a best plan never ends with bags in the godown.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
price: 1 5 10      cap: 1 1 2
sell at 5 and keep the sale:   buy 1 at 1, sell at 5, buy 1 at 5, sell at 10   ->  4 + 5 = 9
best:                          buy at 1, buy at 5, sell 2 at 10                ->  20 - 6 = 14
```

**Why this example?** It is the smallest case where a sale must be **taken back**. On day 1 selling at 5 looks good (+4 on a bag bought at 1). But day 2 pays 10 and can take 2 bags. The best plan does not sell on day 1 at all; it buys there instead. A method that treats a sale as final gets 9, not 14.

```text
price: 1 2 3 4     cap: 1 1 1 1
best: buy on days 0 and 1, sell on days 2 and 3   ->  3 + 4 - 1 - 2 = 4
```

**Why this example?** Each day moves one bag. Day 1 is both "a day to sell the day-0 bag" (profit 1) and "a day to buy a bag for later" (profit 2 on day 3). A method must let one day play either role, and change roles later.

```text
price: 9 7 4       cap: 5 5 5     ->  0
```

**Why this example?** Prices only fall. Any bag bought is sold at a loss or not at all. The answer is 0, and the code must not invent a profit.

We will use the first sample for the hand run: it has a sale that is later partly undone, a purchase on an expensive day, and a big final day that takes bags from three different earlier sources.

Some observations:

- Every bag that is sold was bought on an earlier day. So the profit is a sum over **pairs** `(buy day, sell day)` of `price[sell] - price[buy]`, one pair per bag sold.
- So the problem is a **matching** of bought bags to later sales, where each day can take part in at most `cap[i]` pairs (as a buyer or a seller, counted by net).
- A pair is only worth making if the sell price is **higher** than the buy price.
- If caps were unlimited, the answer would be unlimited too: buy a mountain on a cheap day and sell it on a dear day. The caps are what make the problem interesting.

### Brute force

The cleanest correct method is **dynamic programming over the stock**. Let `best[h]` be the most money made so far while holding `h` bags. On day `i`, any change `d` from `-cap[i]` to `+cap[i]` is allowed, as long as the stock stays at least 0:

```python
for p, c in zip(price, cap):
    nxt = [NEG] * (top + 1)
    for h in range(top + 1):
        for d in range(-c, c + 1):      # d > 0: buy d bags, d < 0: sell -d bags
            if 0 <= h + d <= top:
                nxt[h + d] = max(nxt[h + d], best[h] - d * p)
    best = nxt
answer = max(best)
```

It is exactly right, and our `brute.py` uses it. Here is its table on the small case `1 5 10` with caps `1 1 2`, for stocks 0 to 4 (a dash means "this stock cannot be reached"):

```text
day  price cap   h=0   h=1   h=2   h=3   h=4
0    1     1     0     -1    -     -     -
1    5     1     4     -1    -6    -     -
2    10    2     14    4     -6    -16   -26
```

The answer is the best value in the last row, 14 at stock 0. Read one cell: on day 2 with stock 0, the 14 comes from stock 2 after day 1 (value -6: two bags bought, at 1 and at 5) by selling both bags at 10. The table never says which bag is which, only how many are held. But the stock can reach the sum of all caps, up to `5·10^8`, and each day tries `2·cap + 1` changes: this only works when the caps are tiny.

A second slow method is closer to the fast one: split each day into `cap[i]` separate **one-bag days** with the same price, and run the one-bag trading greedy from the lesson. It is correct (one bag at a time is exactly what the caps allow), but the total number of one-bag days is the sum of the caps, up to `5·10^8`, each with heap work. That is many seconds even in C++, and our anti tests are built to make it run out of time.

Let's also see the obvious greedy fail. "Each day, sell against the cheapest bags bought so far, as long as the price is higher; otherwise buy":

```python
for p, c in zip(price, cap):
    sold = 0
    while sold < c and tickets and tickets[0][0] < p:
        q, k = heapq.heappop(tickets)
        x = min(k, c - sold)
        profit += (p - q) * x
        sold += x
        if k > x:
            heapq.heappush(tickets, (q, k - x))
    heapq.heappush(tickets, (p, c))     # bags that could be bought today
```

On `1 5 10` with caps `1 1 2`, day 1 sells the bag from day 0 for +4, which is final. Day 2 can sell 2 bags, but only one ticket is left (day 1's own bag at 5): +5. Total 9. The true answer is 14. **Lesson: a sale at a middle price can block a better sale later; the greedy must be able to move a sale to a later, higher day.**

### Why sell against the cheapest ticket first

Suppose today can sell only one bag, and two tickets are below today's price, at `q1 < q2`. Selling against `q1` earns `p - q1`, against `q2` earns `p - q2`, which is less. Could saving the cheaper ticket for a later day be better? The ticket at `q1` is worth `p' - q1` on any later day `p'`, and the one at `q2` is worth `p' - q2`. Whatever the later day, the **difference** between the two tickets is the same, `q2 - q1`. So using the cheap one today and the dear one later gives exactly the same total as the other way round, if both get used; and if only one of them is ever used, the cheap one should be the one used. This little **exchange argument** is why "cheapest ticket first" is safe at every step.

### Optimal

The fix is the **undo ticket** you met in the lesson's rice trading, now with counts. Keep a min-heap of tickets `(q, k)`: "`k` bags that can be sold today as if they had been bought at price `q`". Each day `i`, with price `p` and cap `c`:

1. **Sell** against the cheapest tickets while their price is below `p` and today's cap is not used up. Each bag sold against a ticket at `q` adds `p - q` to the profit. A ticket may be used in part; the rest goes back.
2. If `s > 0` bags were sold today, push an **undo ticket** `(p, s)`.
3. Push a **buy ticket** `(p, c)`: today's own bags, which a later day may "buy here".

What does selling against each kind of ticket mean?

- Against a **buy ticket** of day `j`: buy a bag on day `j` at `q = price[j]`, sell it today at `p`. Profit `p - q`. Plain.
- Against an **undo ticket** of day `j`: day `j` had sold a bag at `q = price[j]`. Now we say: day `j` does **not** sell that bag; it is carried on and sold today at `p` instead. The bag's buy price was already paid for in day `j`'s sale; moving the sale from `q` to `p` adds exactly `p - q`. So the undo ticket is priced at day `j`'s sell price, and using it earns the improvement.

So the heap never needs to know which tickets are buys and which are undos. Each ticket is just "a bag that can be sold today, costing `q`", and the greedy always sells the cheapest ones first.

Here is the full loop:

```python
for p, c in zip(price, cap):
    sold = 0
    while sold < c and tickets and tickets[0][0] < p:
        q, k = heapq.heappop(tickets)
        x = min(k, c - sold)
        profit += (p - q) * x
        sold += x
        if k > x:
            heapq.heappush(tickets, (q, k - x))
    if sold > 0:
        heapq.heappush(tickets, (p, sold))
    heapq.heappush(tickets, (p, c))
```

**Why does the buy ticket get the full `c`, not `c - sold`?** Because a later day may undo today's sale. If today sells `s` bags and later all `s` sales are undone, today is no longer a selling day, and its whole cap is free for buying again. Pushing `(p, c)` keeps that option. And it is still safe: the net change of today ends up as "bags bought here later" minus "sales kept", and that always stays within `-c .. +c`. Let's check that carefully, because it is the delicate part:

- Say today sold `s ≤ c` bags. Later, `u` of today's undo tickets are used (`u ≤ s`) and `b` bags of today's buy ticket are used (`b ≤ c`).
- Today's net change in stock is `b - (s - u)` = `b - s + u`.
- Since `u ≤ s`, the net is at most `b ≤ c`. Since `b ≥ 0` and `u ≥ 0`, the net is at least `-s ≥ -c`.

So whatever the later days do with today's tickets, the final plan moves at most `c` bags on this day. And the stock never goes negative, because every sale uses a ticket that stands for a bag from an earlier day.

Let's run it by hand on the first sample: prices `4 2 5 3 7`, caps `1 2 2 1 3`. The heap is shown as `price x count`, cheapest first.

```text
day  p  c   sells (against)                 profit  pushes                heap after
0    4  1   -                               0       buy 4x1               4x1
1    2  2   - (4 is not below 2)            0       buy 2x2               2x2 4x1
2    5  2   2 bags against 2x2: +3 +3       6       undo 5x2, buy 5x2     4x1 5x2 5x2
3    3  1   - (4 is not below 3)            6       buy 3x1               3x1 4x1 5x2 5x2
4    7  3   3x1: +4, 4x1: +3, 5x2 (1): +2   15      undo 7x3, buy 7x3     5x1 5x2 7x3 7x3
```

The profit is 15. Read day 4 slowly. It can sell 3 bags. The cheapest ticket is day 3's buy at 3 (+4), then day 0's buy at 4 (+3), then one of the two tickets at 5 (+2). Which one is taken does not matter for the profit; our code takes the undo ticket, which means "day 2 sells only 1 of its 2 bags; the other one waits and is sold on day 4 at 7". That is exactly the plan in the Problem section: day 2 sells 1 bag, day 4 sells 3.

The two other examples, run the same way:

```text
price 1 5 10, cap 1 1 2
day 0: buy 1x1                                    profit 0
day 1: sell 1 against 1x1: +4; undo 5x1, buy 5x1  profit 4
day 2: sell 2: against 5x1 (+5) and 5x1 (+5)      profit 14

price 1 2 3 4, cap 1 1 1 1
day 0: buy 1x1                                    profit 0
day 1: sell against 1x1: +1; undo 2x1, buy 2x1    profit 1
day 2: sell against 2x1: +1; undo 3x1, buy 3x1    profit 2
day 3: sell against 2x1: +2; ...                  profit 4
```

In the first one, day 2 uses both tickets of day 1: one undoes day 1's sale (+5 more on that bag), the other buys a fresh bag on day 1 (+5). Day 1's net is `1 - 1 + 1 = +1`: it ends up as a buying day, exactly as in the best plan. In the second one, both tickets of day 1 (price 2) are used: one by day 2 and one by day 3. Together they mean that day 1 does not sell after all; it buys. The final plan is "buy on days 0 and 1, sell on days 2 and 3", profit 4.

### Why the tickets carry counts

With caps of 1, each ticket is one bag, and the lesson's one-bag method pushes at most two tickets per day. With caps up to `10^4`, pushing one ticket per bag would put up to `2·10^4` tickets in the heap every day, which is just the bag-by-bag method in disguise. Storing `(price, count)` keeps all bags of the same day and the same kind in **one** ticket. Selling then takes a whole block of bags from the cheapest ticket in one step, and only the last ticket of the day can be split. That is why the work no longer depends on the caps.

A quick check on a falling season, `9 7 4` with caps of 5: day 0 pushes `9x5`; day 1 finds no ticket below 7 and pushes `7x5`; day 2 finds no ticket below 4 and pushes `4x5`. No sale ever happens, and the profit stays 0, as it should. On a wave such as `3 6 2 8` with caps of 1, day 1 sells against 3 (+3) and leaves `6x1` tickets; day 3 sells against 2 (+6), the cheapest, and the total is 9: buy at 3, sell at 6, buy at 2, sell at 8.

### From the lesson's rice trade to this mandi

In the lesson's rice trading, each day moved one sack, and a selling day pushed its price **twice**: once as an undo ticket and once as a buy ticket. Our method is the same idea with counts. A day that sells `s` bags pushes `(p, s)`, the undo ticket, and `(p, c)`, the buy ticket. When `c = 1` and the day sells, that is `(p, 1)` twice, exactly the lesson's rule. When the day does not sell, only `(p, c)` is pushed, again matching the lesson's single push. So if you remember the rice trade, you already know this solution; the only new skill is to keep a count on each ticket and split a ticket when a day's cap runs out in the middle of it.

### Why the greedy is right

The proof that this greedy is optimal comes from **network flow**, which you will meet in a later stage, so here is the idea rather than every detail.

Picture the days as stations on a line. A bag enters the line at a buying day (paying `price[i]`), travels to the right for free (storage costs nothing), and leaves at a selling day (earning `price[j]`). Each station has a capacity `cap[i]` for bags entering or leaving. We want the most valuable way to send bags through.

The greedy adds the days one at a time. When day `i` arrives, the best way to use it is to take, one bag at a time, the most profitable "path" that ends at day `i`: either a fresh bag from a cheap earlier day, or a bag whose earlier sale is moved to day `i`. The heap of tickets lists **all** such paths with their prices, cheapest first:

- a buy ticket at `q` is the path "enter at day `j`, leave today", worth `p - q`;
- an undo ticket at `q` is the path "a bag that left at day `j` now stays on and leaves today", worth `p - q`.

Taking the cheapest ticket while it pays is exactly "take the best improving path". Flow theory says that when the days are added one by one and each new day takes its best improving paths, the result is a best flow for all the days so far. That is the same shape as the proof in the nets problem of this chapter: the best answer for one more day differs from the best answer before it by a few simple changes, and the heap lists every simple change with its price.

We also checked the greedy against the exact DP over the stock on thousands of random seasons (up to 7 days, prices up to 10, caps up to 4) and on long seasons with tiny caps. They agree every time.

> **Note:** The undo ticket is priced at the **sell price** of the day it undoes, not at the buy price of the bag. That is because using it moves an existing sale; the bag was already bought. If you ever add a fee per sale, this is the price that changes: with a fee `f`, the undo ticket must be pushed at `p - f`, so that moving a sale does not pay the fee twice.

### More wrong turns

**A buy ticket only for the capacity left.** It feels tidy to push `(p, c - sold)` instead of `(p, c)`: "today already used `sold` of its cap". But a later day may undo those sales, and then today's whole cap is free again. On `1 5 10` with caps `1 1 2`, day 1 sells its one bag, pushes an undo ticket `5x1` and a buy ticket `5x0` (nothing). Day 2 can sell 2 bags but finds only one ticket at 5: profit `4 + 5 = 9`, not 14. The same happens on `1 2 3 4` with caps of 1: the answer comes out 3, not 4. **Lesson: a ticket must describe what is possible after future undos, not only what is free right now.**

**Bag by bag.** Splitting each day into `cap[i]` one-bag days gives the right answer with the simple one-bag tickets. But the caps add up to `5·10^8` on the large tests. It is the slow idea of this problem.

**Selling only at local peaks.** For one bag with no caps, a famous trick is "add every rise `price[i+1] - price[i]` when it is positive". With caps, that trick has no way to know how many bags each rise can carry, and it is simply a different problem. Do not reach for it here.

**32-bit profit.** On the large tests the profit reaches about `10^14`.

How should you test a trading greedy like this one? Write the DP over the stock and run both on many tiny seasons: up to 7 days, prices up to 10, caps up to 4. Make some seasons rise, some fall and some go up and down, because undo tickets only matter when a high price comes after a middle one. Then change one thing at a time in the greedy (for example, the buy ticket count, or the strict `<`) and watch which small seasons fail. Every counter-example in this editorial was found that way, in seconds.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap a **min-heap** ordered by ticket price? Yes.
- Do we stop selling when the cheapest ticket is **not below** today's price (equal earns nothing)? Yes.
- When a ticket is used in part, do we push back its **remaining** count? Yes.
- Do we push the undo ticket `(p, sold)` only when `sold > 0`, and the buy ticket `(p, c)` with the **full** cap every day? Yes.
- Is the profit 64-bit? Yes, and the per-step product `(p - q) * x` is at most `10^6 · 10^4 = 10^10`, so it needs 64 bits too.

[[code-tabs]]

C has no priority queue, so the C version writes a small min-heap of `(price, count)` pairs. The JavaScript version uses a tiny heap class; the profit stays below `5·10^14`, under `2^53`, so plain `Number` values are exact. Java uses a `PriorityQueue<long[]>` ordered by the price.

In C++, `priority_queue` is a max-heap by default, so we give it `greater<>` to put the cheapest ticket on top; the `auto [q, k]` line copies the top before `pop()`, because the reference would be invalid after the pop. In Python, tuples `(price, count)` compare by price first, which is exactly the order we need; ties on price compare counts, which does not matter. In every language, read the prices line and the caps line in that order, as the input gives them.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each sell frame shows bags sold against the cheapest ticket, and each undo frame shows the ticket left behind so that a later day can take over today's sales.

[[visual:onion-dry-run]]

When you read the frames, follow the profit. It only grows on sell frames, by `(p - q) * x`. On day 4 there are three sell frames in a row, one per ticket used: the cap of 3 is spread over three different earlier sources.

### What is the time complexity?

Each day pushes at most two tickets, plus at most one "rest of a ticket" when the last ticket used is only partly sold. Every other pop removes a ticket for ever. So there are at most about `3n` pushes and as many pops in the whole season, each `O(log n)`. The time complexity is `O(n log n)` per season, and `O(N log N)` over the file with `N ≤ 5·10^4`. It does not depend on the size of the caps, which is the whole point of storing counts in the tickets.

### What is the space complexity?

The heap holds at most about `2n` tickets: `O(n)`.

### Interesting observations

- The heap never stores which tickets are buys and which are undos. Both are "a bag that can be sold here at cost `q`", and the greedy treats them the same.
- A day can end up as a buyer even if it sold when it was processed: that happens when its sales are undone and its buy ticket is used. The net check above shows the cap is still respected.
- With all caps equal to 1, the method is exactly the one-bag undo-ticket greedy from the lesson: push the price once as a buy ticket, and once more as an undo ticket when the day sells.
- The answer is 0 exactly when no day has a later day with a higher price.
- Profit only ever grows, one sale at a time, and an undo never lowers it: moving a sale to a higher price can only add.
- If you print the heap at the end, the tickets left are bags that were never worth selling: all of them cost at least as much as every later price.
- The number of tickets in the heap grows by at most two per day, so the heap stays small compared to the number of bags it stands for.
- Days with equal prices never trade with each other: a ticket at `q` is only used on a day with a price strictly above `q`.
- The order of the days matters only through "earlier" and "later". Two seasons with the same prices in a different order can have very different answers: `1 9` gives a profit, `9 1` gives none.

### A careful look at day 4 of the sample

Day 4 is where all the earlier decisions meet. Its price, 7, is the highest of the season, and its cap, 3, is the largest. The heap holds five bags' worth of tickets: `3x1` (day 3 could buy), `4x1` (day 0 could buy), `5x2` (day 2's sales could be moved here) and `5x2` (day 2 could also buy). The greedy takes the cheapest three bags: 3, 4 and one 5. If instead day 4 had a cap of 5, it would take five of the six bags: `4 + 3 + 2 + 2 + 2 = 13` more, profit 19. That uses both of day 2's undo tickets and one bag of its buy ticket, so day 2's net is `1 - 2 + 2 = +1`: day 2 ends up **buying** one bag instead of selling two, well within its cap of 2. The stock then goes `1, 3, 4, 5, 0` and the money `-4 - 4 - 5 - 3 + 35 = 19`. Working such variations by hand is the best way to trust the ticket accounting.

### Thinking in pairs

Another way to read the final answer is as a list of pairs "bought on day `j`, sold on day `k`". For the first sample, one such list is:

```text
bag 1: bought day 0 at 4, sold day 4 at 7   ->  +3
bag 2: bought day 1 at 2, sold day 2 at 5   ->  +3
bag 3: bought day 1 at 2, sold day 4 at 7   ->  +5
bag 4: bought day 3 at 3, sold day 4 at 7   ->  +4
total                                        ->  15
```

Each day takes part in at most its cap of pairs on net: day 1 buys 2 (cap 2), day 2 sells 1 (cap 2), day 4 sells 3 (cap 3). The greedy never builds this list, but every sale it makes adds exactly one pair's profit, and every undo turns a pair `(j, k)` into `(j, k')` with a later, higher `k'`. That is why the running profit is always the value of some valid list of pairs.

### What an undo ticket is not

An undo ticket does not give back the money of the earlier sale, and it does not buy a new bag. It only **moves** a sale to a later day. That is why its price is the earlier sale price: the profit of the bag goes from `old - buy` to `new - buy`, a change of `new - old`. If you price the undo ticket at the bag's buy price instead, the bag's profit is counted twice. If you forget the undo ticket, a sale can never move. Both mistakes give wrong answers on the triple `1 5 10` with caps `1 1 2`.

### Common mistakes

- No undo tickets: a middle-price sale is final, `1 5 10` with caps `1 1 2` gives 9, not 14.
- A buy ticket for `c - sold` instead of `c`: gives 9 on the same case, and 3 instead of 4 on `1 2 3 4` with caps of 1.
- Forgetting to push back the rest of a partly used ticket: bags disappear from the heap.
- Selling against a ticket with price **equal** to today's: harmless for the profit, but it wastes cap and adds useless tickets; use a strict `<`.
- Trading one bag at a time: correct but about `5·10^8` steps on the large tests.
- A 32-bit profit, or a 32-bit product `(p - q) * x`.
- A max-heap by mistake: it would sell against the **most** expensive tickets first.

### How the tests catch each mistake

Seasons built from triples "low, middle, high" with a big cap on the high day catch the missing undo tickets and the short buy tickets: the middle sale must be moved. Seasons with prices in waves make sales and undos happen again and again. Rising seasons with large caps push the profit far past `2^31`. Seasons where every cap is near `10^4` stop the bag-by-bag method. Falling seasons check that the answer 0 comes out with no invented profit.

### Edge cases our tests check

A single day (nothing can be sold after buying, so 0); two days with a rise and with a fall; all prices equal (answer 0); prices only falling; caps all 1 (the lesson's one-bag case); a huge cap on the last day; the largest prices and caps; and thousands of small seasons in one file, which also checks that the heap and the profit start fresh for every season.

### Interview follow-ups

- "Each sale pays a fee `f` per bag." Sell only when `q + f < p`, earn `p - q - f`, and push the undo ticket at `p - f` (so moving the sale later does not pay the fee twice).
- "The godown holds at most `K` bags." Now the stock has an upper limit too, and the simple heap is not enough; the problem becomes a min-cost flow with capacities on the edges between days.
- "Prices to buy and to sell differ (a spread)." A natural start is to push buy tickets at the buying price and undo tickets at the selling price of the day; before you trust it, compare it with the DP over the stock on small cases, exactly as we did here.
- "Print the plan." Keep, with each ticket, the day it came from, and record each sale's pair; then compute each day's net from the pairs.
- "Only one bag in stock at a time." That is the classic single-share problem, where the best plan is a set of non-overlapping buy-sell pairs; it is solved by a different, simpler greedy or a small DP.
- "At most `k` sales in the whole season." The heap alone cannot count sales across days, because an undo moves a sale instead of adding one. This needs a DP over the number of sales, or a penalty search on top of the greedy.
- "Answer for every prefix of the season." The running profit after each day is the best profit for the season cut at that day, so one pass prints all answers.

**Reflection: when a sale may later look too early, leave behind a ticket priced at that sale, so a better day can take it over; with counts on the tickets, the heap handles big caps in `O(n log n)`, and the accounting of buys, sales and undos keeps every day within its cap.**
