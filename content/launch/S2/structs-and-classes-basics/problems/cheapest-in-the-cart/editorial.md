## Problem

**A shopping cart lists items as records: a name and a price. Print the name and the price of the cheapest item. If the lowest price is shared, print the item that comes first. Write `cheapestIndex`, which returns that item's index.**

```text
Input          Output
6              Sugar 48
Atta 320
Ghee 540
Rice 95
Sugar 48
Dal 130
Salt 48
```

The lowest price is `48`. Sugar and Salt both cost `48`, and Sugar comes first in the cart, so we print Sugar.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The answers decide the starting value, the comparison sign and the data type.

Let's break the statement into its **key parts**:

- We get `n` **items**, one per line, in cart order.
- Each item is **one record** with two fields: `name` and `price`.
- We print the **name and the price of the same item**: the cheapest one.
- On a tie we print the **first** item with the lowest price.
- The function returns an **index**, so `main` can print both fields of that one item.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct Item {
    string name;
    int price;
};

int cheapestIndex(const vector<Item>& cart) {
    // return the index of the item with the lowest price
}
```

We don't know the body yet. But we know what goes in (a list of records) and what comes out (one index).

### Questions about the cart

- Can the cart be empty? **No**. There is at least `1` item.
- How many items? **Up to 2·10^4.**
- Is it sorted by price? **No**.
- Can two items have the same price? **Yes**.

### Questions about the fields

- Can a price be `0` or negative? **No**. It is at least `1`.
- How big can a price be? **Up to 10^9.** That fits in a 32-bit `int` (its limit is about `2.1·10^9`), so `int` is enough here.
- Can a name have spaces? **No**. One word of `1` to `20` letters.

> **Note:** "What is the smallest possible value?" matters a lot for a minimum. Every price is at least `1`, so a starting value of `0` is already lower than every real price.

### Questions about the output

- One line: the name, one space, the price.
- There is always an answer.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Kaju 450, Badam 600, Pista 900   ->  Kaju 450
```

**Why this example?** The cheapest item is the first one. If the code starts from index `0`, the answer is already in hand.

```text
Soap 40, Bread 35, Eggs 7   ->  Eggs 7
```

**Why this example?** The prices keep falling, so `best` must move at every step, right up to the last item.

```text
Atta 320, Ghee 540, Rice 95, Sugar 48, Dal 130, Salt 48   ->  Sugar 48
```

**Why this example?** The minimum moves twice, then a later item ties with it. It checks the tie rule and that the printed name belongs to the cheapest item.

We will use the last example for our hand run.

Some observations:

- We must look at **every** item. The cheapest can be anywhere.
- Keeping the **index** of the cheapest item gives us its name and its price together.
- On a tie the first item must stay, so a later item replaces `best` only if it is **strictly** cheaper.

### Brute force

The direct idea uses two passes: find the lowest price, then find the first item with that price.

```python
def cheapest_index(cart):
    low = min(it.price for it in cart)
    for i in range(len(cart)):
        if cart[i].price == low:
            return i
```

This is correct, but it reads the cart twice.

### Optimal

One pass is enough. Keep `best`, the index of the cheapest item so far. **Start it at a real item, index `0`.** Then for each next item, ask: is `cart[i].price < cart[best].price`?

```python
def cheapest_index(cart):
    best = 0
    for i in range(1, len(cart)):
        cur = cart[i].price
        best_price = cart[best].price
        if cur < best_price:
            best = i
    return best
```

Let's run it by hand on the third example, starting from index `0`:

- `best = 0`: Atta, `320`.
- `i = 1`: Ghee, `540`. Is `540 < 320`? No.
- `i = 2`: Rice, `95`. Is `95 < 320`? Yes. `best = 2`.
- `i = 3`: Sugar, `48`. Is `48 < 95`? Yes. `best = 3`.
- `i = 4`: Dal, `130`. Is `130 < 48`? No.
- `i = 5`: Salt, `48`. Is `48 < 48`? No. `best` stays `3`: the tie keeps Sugar.
- The function returns `3`, and `main` prints `Sugar 48`.

A wrong turn worth seeing: many people write `low = 0` and then `if (price < low)`. Every price is at least `1`, so the condition is never true. The code prints the first item's name with price `0`, which is not even a price in the cart. **Lesson: a minimum must start from a real value from the input, or from something bigger than every possible value. The first record is the safest choice.**

> **Note:** In Java, `new Item[n]` makes `n` empty slots that hold `null`, not `n` items. You must write `cart[i] = new Item(name, price)` for each one. Writing `cart[i].price = ...` into an empty slot throws a `NullPointerException`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `best` start at index `0`, a real item? Yes, never at price `0`.
- Is the comparison strict `<`? Yes, so the first item stays on a tie.
- Does the loop reach `n - 1`? Yes.
- In Java, is every slot filled with `new Item(...)`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each item, where `best` is, and what is printed.

[[visual:cheapest-cart-dry-run]]

### What is the time complexity?

One comparison per item, so the time complexity is `O(n)`.

### What is the space complexity?

The cart takes `O(n)`. The search needs `O(1)` extra.

### Interesting observations

- This is the topper problem turned upside down: `>` becomes `<`. The loop, the index and the tie rule stay the same.
- Starting from the first record removes the question "what is a big enough start value?".
- Prices up to `10^9` fit in `int`; the bill problem will multiply prices and need 64-bit.

### Common mistakes

- Starting the minimum at `0`, so nothing is ever lower.
- Using `<=`, so the last of the tied items wins.
- In Java, forgetting `new` for each item, which gives a `NullPointerException`.
- Printing `cart[i].name` after the loop instead of `cart[best].name`.

### Edge cases our tests check

One item, all prices equal, the cheapest first, the cheapest last, a three-way tie in the middle, prices of `10^9`, `20`-letter names, and `2·10^4` items.

### Interview follow-ups

- "Return both the cheapest and the most expensive item." Keep two indexes in the same loop.
- "What if the cart can be empty?" Then there is no answer; return `-1` and let the caller print a message.

**Reflection links a new idea to an old one: a minimum over records is the same running-best loop as a maximum, with the sign flipped and the start taken from a real record.**
