## Problem

**Let one counter collect money through any object that keeps the promise of `PayMethod`.**

```text
Input           Output
7               paid
cash asha 100   paid
khata ravi 60   refused
bill asha 70    110
bill ravi 40    20
bill asha 40
taken
left ravi
```

Asha pays 70 of her 100 and cannot pay 40 more. Ravi's khata takes 40. So the counter has 110, and Ravi may still owe 20 more.

## Understand The Problem

- An interface is a list of promises. `pay` promises an answer, and no change when the answer is no.
- The limit of `Upi` is known only to `Upi`. The counter never sees it.
- `taken` and `refused` belong to the counter, not to a way to pay.

> **Note:** The three classes share no code, and that is fine. They share what can be asked of them.

## Coming Up With The Solution

### Example 1: two bills at lunch

Nila has 90 on UPI with a limit of 50. A bill of 60 is refused and she still has 90. A bill of 45 is paid and leaves 45. The counter has taken 45 and refused 1.

**Why this example?** A bill smaller than the balance can still be refused, and only the UPI object knows why.

### Brute force

Put an `if` for each kind into `collect` and change the fields of cash, UPI and khata from there. It works for three kinds. The fourth means opening the counter again, and the rules of four classes stand in one method.

### Optimal

Each class keeps its money private and checks all its reasons to refuse before it changes anything. `Counter` calls `pay` once, adds to `taken` or to `refused`, and hands the answer on. `Coupons` works without a change in `Counter`.

```text
          «interface»
           PayMethod  <- - - - - - Counter
         pay, left       uses      collect, taken, refused
      ^     ^     ^     ^
      |     |     |     |
    Cash   Upi  Khata  Coupons (the program's)
```

## Writing The Solution

Make one `Counter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) for a command and the extra space is O(1).

Common mistake: Letting the counter decide with `left() >= amount`. This looks like using the interface, but the counter then guesses a rule that is not its own. A UPI limit or a coupon breaks the guess.

**Ask the object to do the work, then believe its answer.**
