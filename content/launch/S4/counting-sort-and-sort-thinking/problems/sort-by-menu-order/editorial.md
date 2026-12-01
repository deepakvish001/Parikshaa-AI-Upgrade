## Problem

**Given a list of orders `a` and a menu card `b` of different codes, print the orders sorted by their place on the menu card. Codes that are not on the menu go at the end, in increasing order.**

```
Input:
7 3
20 5 10 30 20 2 10
30 10 20

Output:
30 10 10 20 20 2 5
```

The menu says 30 first, then 10, then 20. So the 1 plate of 30 comes first, then the 2 plates of 10, then the 2 plates of 20. The codes 5 and 2 are not on the menu, so they come last, smallest first: 2, then 5.

## Understand The Problem

Let's not jump to code. This is a sorting problem, but the order is **not** the usual order of numbers. Let's pin down exactly which plate comes before which.

Take 2 plates with codes `x` and `y`. Which is served first?

- **Both on the menu:** the one whose code appears earlier on the menu card. 30 before 10, even though 30 is bigger.
- **Only one on the menu:** the menu dish. Every menu dish comes before every special request, even when the special request has a smaller code (2 comes after 20 in the example).
- **Neither on the menu:** the smaller code first. 2 before 5.
- **Same code:** it does not matter, they print the same.

So we have **two different orders glued together**: the menu order for menu dishes, then the number order for the rest. Our job is to turn that into one sort.

Now the details that decide the output:

- **Repeats are kept.** If 10 is ordered twice, 10 is printed twice. We are sorting the orders, not listing the dishes.
- **A menu dish that nobody ordered does not appear.** The menu can be longer than the order list.
- **The menu codes are all different,** so every menu dish has exactly 1 place.
- **We print exactly `n` codes** on 1 line.

The shape of the solution, before we know it:

```
read a and b -> give each plate a position rule -> sort the plates by that rule -> print them
```

> **Note:** Whenever a sort uses a "strange" order, try to write the order as **one number per item**, a key. If you can, the problem becomes "compute keys, sort keys", and the library sort does the rest.

### Questions about the input

- How many orders and menu dishes? **Up to 10^5 each.**
- How large is a code? **From 1 to 10^9.** Too large to use as an array index.
- Is the menu sorted? **No.** It is in serving order, which can be anything.
- Can orders repeat? **Yes.** Can menu codes repeat? **No.**
- Can an order be missing from the menu? **Yes.** Can every order be missing? **Yes**, as in Sample 3.

### Questions about the output

- How many numbers? **Exactly `n`.**
- Is there a tie to break? **Only between equal codes**, and equal codes print the same, so the output is unique.

Short questions, but each one changes the code: codes up to 10^9 rule out a plain array of places, repeats rule out a set, and missing codes need their own rule.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work out a few cases by hand first.

**Example 1:** orders `20 5 10 30 20 2 10`, menu `30 10 20` → `30 10 10 20 20 2 5`.

**Why this example?** It has everything: menu dishes in a menu order that is not the number order, repeats, and 2 special requests that arrive in the "wrong" order (5 before 2).

**Example 2:** orders `4 4 1 9 1 4`, menu `9 7 4 3 1` → `9 4 4 4 1 1`.

**Why this example?** Every order is on the menu, and 2 menu dishes (7 and 3) were never ordered. It checks that unordered menu dishes leave no trace, and that 3 plates of the same dish stay together.

**Example 3:** orders `8 3 8 1`, menu `5 6` → `1 3 8 8`.

**Why this example?** Nothing is on the menu. Then the answer is simply the orders sorted by code. A program that only handles menu dishes prints nothing here.

Let's hand run Example 1 from index 0. First, write down each menu dish's place: 30 is place 0, 10 is place 1, 20 is place 2. Now go through the orders:

- `a[0] = 20`: on the menu, place 2.
- `a[1] = 5`: not on the menu.
- `a[2] = 10`: place 1.
- `a[3] = 30`: place 0.
- `a[4] = 20`: place 2.
- `a[5] = 2`: not on the menu.
- `a[6] = 10`: place 1.

The menu plates sorted by place: 30 (place 0), 10, 10 (place 1), 20, 20 (place 2). The others sorted by code: 2, 5. Together: `30 10 10 20 20 2 5`.

Observations:

- **Each menu dish's place is a number from 0 to `m - 1`.** Sorting menu plates means sorting by that number.
- **The special requests need numbers larger than every place,** and those numbers must grow with the code.
- **Codes are too big for an array,** so the place of a code must be found with a hash map or a binary search.
- **Equal codes get equal keys,** so they end up side by side, which is what we want.

### Brute force

The most direct way follows the menu card like the cook does.

```
out = empty
for each menu code c, in menu order:
    for each order x:
        if x == c: append x to out
extras = the orders that are not on the menu, sorted
append extras to out
print out
```

It is clearly correct: it serves exactly the way the statement describes. How slow is it? For each of the `m` menu codes it scans all `n` orders, so `n · m` steps. With `n = m = 10^5` that is `10^10` steps, far too slow. On small tests it is our checker, `brute.py`.

### Optimal

The brute force asks "which orders are this dish?" `m` times. Let's turn it around and ask, once per order, **"where does this plate go?"**, as a single number, the **key**.

- If `x` is on the menu at place `p`, the key is **`p`**, a number from 0 to `m - 1`.
- If `x` is not on the menu, the key is **`m + x`**.

Why `m + x`? Because `x ≥ 1`, the key `m + x` is at least `m + 1`, larger than every menu place. And because it grows with `x`, special requests with smaller codes get smaller keys. So **sorting the keys gives exactly the serving order**: all menu places first, in menu order, then all special requests, by code.

After sorting, we turn each key back into a code:

- A key `k < m` is a menu place, so the code is `b[k]`.
- A key `k ≥ m` is a special request, so the code is `k - m`.

This key trick is the "keep extra information in the sort key" idea from the lesson. There, a `long` encoding like `value · N + index` let one number carry 2 facts. Here one number carries 2 facts too: **which group** (menu or not) and **the order inside the group**.

To find the place of a code, use a hash map from code to place (Python `dict`, JavaScript `Map`). In C++ and Java we can stay with sorting, the chapter's tool: make the pairs `(code, place)` for the menu, sort them by code, and for each order find its code with a **binary search**. If the code is there, its place is next to it. If not, the plate is a special request.

Let's walk Example 1 with keys. `m = 3`, places: 30 → 0, 10 → 1, 20 → 2.

```
order:  20   5  10  30  20   2  10
key:     2   8   1   0   2   5   1
```

The special requests got `3 + 5 = 8` and `3 + 2 = 5`. Sort the keys: `0 1 1 2 2 5 8`. Decode: 0 → `b[0] = 30`, 1 → 10, 1 → 10, 2 → 20, 2 → 20, 5 → `5 - 3 = 2`, 8 → `8 - 3 = 5`. Output `30 10 10 20 20 2 5`. Correct.

Example 3: `m = 2`, no order on the menu. Keys are `2 + 8 = 10`, `2 + 3 = 5`, `10`, `2 + 1 = 3`. Sorted: `3 5 10 10`. Decoded: `1 3 8 8`. Correct.

Example 2: `m = 5`, places 9 → 0, 7 → 1, 4 → 2, 3 → 3, 1 → 4. The orders `4 4 1 9 1 4` get the keys `2 2 4 0 4 2`. Sorted: `0 2 2 2 4 4`. Decoded: `9 4 4 4 1 1`. The places 1 and 3 never appear among the keys, so 7 and 3 are never printed, exactly as the statement wants. Nothing special had to be written for unordered menu dishes: they simply have no plate, so they have no key.

**Why is it correct?** For 2 plates, compare their keys. Both on the menu: the keys are their places, so the earlier place comes first. One on the menu: its key is at most `m - 1`, the other's is at least `m + 1`, so the menu dish comes first. Neither: the keys are `m + x` and `m + y`, which compare like `x` and `y`. Every case matches the serving rule, so sorting by key sorts by the rule.

Now the tempting wrong turns.

The first is the **default value of a map**. In C++, `pos[x]` on a `std::map` or `unordered_map` creates the entry if it is missing, with value 0. It feels like a quick lookup, so you write `key = pos[x]`. On Example 1 the plates 5 and 2 get place 0, the same as 30. **But this gives the wrong answer!** Sorting by `(place, code)` prints `2 5 30 10 10 20 20`: the special requests are served together with the first menu dish. The lesson: never use `[]` to **ask** whether a key exists. Use `find` or `count` in C++, `containsKey` or `getOrDefault` in Java, `in` in Python. And make sure a "missing" answer cannot look like a real place.

The second is **sorting the special requests by input order**. If you collect them in a separate list and simply append it, `5 2` comes out as `5 2`, but the statement asks for `2 5`. Read the rule for every group, not just the main one.

The third is **dropping repeats**. A shortcut "for each menu dish, print it if it was ordered" uses a set of ordered codes. It prints 10 once in Example 1, but 10 was ordered twice. We are sorting a list of plates, not a list of dishes. Counting would fix it (print each menu dish `count[c]` times), and that is a correct alternative, a counting-sort flavour of the same idea.

> **Note:** When you design a key for 2 groups, put a gap between them that no real value can cross. Here every menu place is below `m` and every special key is above `m`. If special requests got the key `x` instead of `m + x`, a code 1 would land between places 0 and 2 and break the order.

**C++: sorted (code, place) pairs, binary search, then sort the keys.**

```cpp
vector<pair<long long, int>> menu(m);
for (int i = 0; i < m; i++) menu[i] = {b[i], i};
sort(menu.begin(), menu.end());
vector<long long> keys(n);
for (int i = 0; i < n; i++) {
    long long x = a[i];
    auto it = lower_bound(menu.begin(), menu.end(), make_pair(x, INT_MIN));
    keys[i] = (it != menu.end() && it->first == x) ? it->second : m + x;
}
sort(keys.begin(), keys.end());
for (int i = 0; i < n; i++) {
    long long k = keys[i];
    cout << (i ? " " : "") << (k < m ? b[k] : k - m);
}
cout << "\n";
```

`lower_bound` with `(x, INT_MIN)` finds the first pair whose code is at least `x`. If its code equals `x`, the dish is on the menu.

**Java: the same with 1 `long` per menu dish.**

```java
final long S = 1L << 17;
long[] menu = new long[m];
for (int i = 0; i < m; i++) menu[i] = b[i] * S + i;
Arrays.sort(menu);
long[] keys = new long[n];
for (int i = 0; i < n; i++) {
    long x = a[i];
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (menu[mid] < x * S) lo = mid + 1;
        else hi = mid;
    }
    keys[i] = (lo < m && menu[lo] / S == x) ? menu[lo] % S : m + x;
}
Arrays.sort(keys);
```

Packing `code · S + place` with `S = 2^17 = 131072 > 10^5` keeps the pair in 1 `long` (at most about `1.3 · 10^14`), so `Arrays.sort` on a primitive array sorts by code without any boxing. Then `menu[lo] / S` is the code and `menu[lo] % S` is the place.

## Writing The Solution

If the key idea is clear, the code is short. Sanity checks first:

- Does a menu dish get its place, 0 to `m - 1`?
- Does a missing dish get `m + x`, and never place 0 by accident?
- Are the keys stored in a 64-bit type? (`m + x` is at most about `1.0001 · 10^9`, which still fits an `int`, but the Java packing `code · S` does not.)
- Is every key decoded back: `b[k]` for `k < m`, `k - m` otherwise?
- Are repeats kept, so exactly `n` codes are printed?

[[code-tabs]]

All 5 programs compute 1 key per plate, sort the keys, and decode them. Python and JavaScript find the place with a hash map; C++, Java and C sort the menu by code and use a binary search. The output is built in a buffer and printed once, because `10^5` separate prints are slow.

## Testing / Reflection

Let's run the code on Example 1 and watch each plate get its key.

[[visual:menu-key-dry-run]]

The plates get the keys `2 8 1 0 2 5 1`. After sorting they are `0 1 1 2 2 5 8`, which decode to `30 10 10 20 20 2 5`.

**Time complexity:** O(m log m) to sort the menu, O(n log m) for the binary searches, and O(n log n) to sort the keys. With a hash map the lookups are O(1) each on average. For `n = m = 10^5` that is a few million steps, against `10^10` for the brute force.

**Space complexity:** O(n + m) for the keys and the menu.

Interesting observations:

- **A custom order becomes one number.** Once each plate has a key, any sort works, and stability does not even matter because equal keys mean equal codes.
- **Two groups need a gap in the key.** Places live below `m`, special requests above.
- **The key can be decoded,** so we never had to carry the original code next to it.
- **The counting view:** count each menu dish's orders and print `b[0]` `count` times, then `b[1]`, and so on. That is O(n + m) plus sorting the special requests, a counting sort over menu places.

How we tested it:

- The brute force, which serves dish by dish, checked every small test.
- Tests with many special requests in random order catch "append in input order".
- Tests where special requests have codes smaller than menu codes catch a missing dish that gets place 0.
- Tests with few distinct dishes and many repeats catch a program that prints each dish once.
- Tests where no order or every order is on the menu check both groups alone.
- Tests with `n = 10^5` and codes up to `10^9` check speed and large values.

Common mistakes:

- Using `map[x]` to test whether `x` is on the menu.
- Giving special requests the key `x` without the `m +` gap.
- Forgetting to sort the special requests.
- Printing each menu dish once instead of once per plate.
- Using a plain array `place[code]` with codes up to `10^9`.

Related problems in this chapter: `dense-rank-scoreboard` (keeping indices through a sort), `consistency-badge-level` (a count array instead of a sort), and `k-lightest-parcels-positions` (sorting `(value, index)` pairs).

Interview follow-ups:

- **What if the special requests should keep their input order?** Give them the key `m + i`, where `i` is their position in the orders.
- **What if the codes are strings?** Use a hash map from string to place, and for special requests sort them separately by string, then append.
- **Can you do it without sorting the plates?** Yes: count the orders of each menu dish with a hash map, print `b[j]` `count[b[j]]` times for each `j`, and sort only the special requests.
- **What if the same menu is used for many days of orders?** Build the code-to-place map once, in O(m). Each day then costs only O(n log n) for its own keys, however long the menu is.

**Revision card:** key = place of `x` (0 to `m - 1`) if on the menu, else `m + x`; sort the keys; decode `k < m` as `b[k]`, else `k - m`; place lookup by hash map or binary search over sorted `(code, place)` pairs.

**When a sort follows a strange order, turn that order into one number per item, leave a gap between groups, and let an ordinary sort do the work.**
