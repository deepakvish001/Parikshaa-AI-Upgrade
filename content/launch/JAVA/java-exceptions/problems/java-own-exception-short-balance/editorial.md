## Problem

**How do you report that a payment failed, with the facts the caller needs, without spending anything?**

```text
Input          Output
4              balance 100
1 100          short 20 at 3 balance 100
2 3 30 50 40   balance 0
2 2 60 40      refused
1 0
```

The wallet has 100. The tray 30, 50, 40 totals 120, so 20 is missing; the running totals are 30, 80 and 120, and the third passes 100. The balance stays 100.

## Understand The Problem

- The exception carries two numbers about one failed tray.
- A tray that fails leaves the balance as it was.
- A total equal to the balance is allowed.

> **Note:** `getShort` is about the whole tray, while `getFirstItem` is about where the money ran out.

## Coming Up With The Solution

### Example 1: the third plate

The balance is 25 and the tray is 10, 10, 10, 10. The running totals are 10, 20, 30 and 40. The third one is the first above 25, so the first item is 3. The whole tray is 40, so 15 is missing. The method throws, and the balance is still 25.

**Why this example?** the two numbers come from different places in the list.

### Brute force

Sum the tray in one loop, then loop again to find the first item that does not fit. It is correct and only repeats a little work.

### Optimal

Make `ShortBalanceException` extend `Exception`, so it is checked and every caller must handle it. Give it two `final` fields, set in the constructor. In `payAll` add the prices into a `long`, remembering the first position where the sum passes the balance. After the loop, throw if the total is too big; otherwise subtract it once. A bad `add` is a programming mistake, so it uses the unchecked `IllegalArgumentException`.

## Writing The Solution

Make one `ShortBalanceException`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total items) and the extra space is O(1).

Common mistake: subtracting item by item, which leaves a half-paid tray; keeping the total in an `int`; or throwing inside the loop, which reports too small a shortage.

**Decide first, change the balance once, and let your exception carry the facts.**
