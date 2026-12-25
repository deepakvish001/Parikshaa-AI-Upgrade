## Problem

**Which wallet class keeps its money where outside code cannot touch it?**

```text
Input             Output
2 5               ok
add 1 100         ok
scribble 1 9999   no
give 1 2 30       70 0
pay 2 50          70 30
show 1
```

After 100 is added, the scribble creates ordinary properties that the class never reads. Wallet 1 gives 30, so it has 70 and wallet 2 has 30, which is too little to pay 50.

## Understand The Problem

- `scribble` writes several likely property names, including the string `"#money"`, which is not the private field.
- `show` also counts the visible properties of a new wallet, so a public field is caught even without a scribble.

> **Note:** scribble adds new ordinary properties to that one object, so the count is taken on a new wallet.

## Coming Up With The Solution

### Example 1: an empty wallet and a full one

Take two wallets. `add(50)` on the first returns `true`. `give` of 80 to the second returns `false` and neither changes. `give` of 50 returns `true`: the first has 0 and the second has 50.

**Why this example?** a refused transfer must not add money anywhere.

### Brute force

Keep the money in a property such as `_money`. It behaves well with polite code, but any line outside the class can set it, and `Object.keys` lists it.

### Optimal

Declare `#money = 0` in the class. JavaScript allows the name `#money` only inside the class body, so no outside line can reach it, and it is not listed among the keys. Each method checks the amount first and changes the money after. `give` reuses `pay` and credits the other wallet only when the payment succeeded; inside the class, `other.#money` is allowed.

## Writing The Solution

Make one `MessWallet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(n).

Common mistake: treating an underscore as protection.

**A `#` field is private by the rule of the language, not by good manners.**
