## Problem

**How can a stall be a food counter and a game counter and still own one cash box?**

```text
Input      Output
1 3        won
10         0 0 2 1
s 1 20 2   0
g 1 5 55
c 1
```

The cash is 10, then 50 after the sale, then 55 with the fee. The prize is 55, so the box is emptied and both counters read 0.

## Understand The Problem

- Both counters read the same `cash`, so the first two numbers of a check are always equal.
- A prize is paid when the cash, fee included, is at least the prize.

> **Note:** a stall's box is its own; two stalls never share.

## Coming Up With The Solution

### Example 1: a sale that pays a prize

Open a stall with 0 rupees. Sell one plate for 30: the box holds 30. A game with fee 5 and prize 35 follows: the fee makes 35, which is enough, so the prize is paid and the box holds 0. With two boxes the game box would hold only 5 and the prize would be refused.

**Why this example?** the money earned at one counter is spent at the other.

### Brute force

Let each counter have its own box and move the money over after every call. It is easy to miss one place, and then the two counters report different cash.

### Optimal

Plain inheritance puts one `CashBox` inside `FoodCounter` and a second one inside `GameCounter`, so `ComboStall` would hold two. Writing `virtual public CashBox` in both counters makes them share one. A shared virtual base has one special rule: the most derived class constructs it. So `ComboStall` writes `: CashBox(start)`; whatever the counters pass to `CashBox` is ignored.

## Writing The Solution

Make one `ComboStall`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q + m) and the extra space is O(m).

Common mistake: passing the start money to a counter's constructor and expecting it to reach the shared box. The box is then opened with 0.

**One shared base needs `virtual`, and the last class builds it.**
