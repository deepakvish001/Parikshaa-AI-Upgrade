## Problem

**How does one card move credits to another so that no rule is ever broken?**

```text
Input       Output
3 3         NO 100 450
100 450 0   OK 40 60
1 2 60      NO 60 60
1 3 60      40 450 60
3 3 10
```

Card 2 holds 450, so 60 more would make 510 and the request is refused. The same 60 fits into card 3. The last request names the same card twice, so it is refused as well.

## Understand The Problem

- A refused request changes neither card.
- The last line shows that credits are never made or lost: their total stays the same.

> **Note:** both cards are objects of one class, so `give` may read and write `other.credits`.

## Coming Up With The Solution

### Example 1: a full receiver

Take card A with 200 and card B with 480. A gives 30 to B. It is not the same card, 30 is positive and A has enough, but 480 plus 30 passes 500, so the answer is `NO` and both stay. Then A gives 20: every check passes, A drops to 180 and B rises to 500.

**Why this example?** the limit of the receiver matters even when the sender has plenty.

### Brute force

Keep a plain array of balances and write the checks wherever a balance changes. The cost is the same, but nothing stops another part of the program from skipping a check.

### Optimal

Keep the number private. In `give`, first return `false` for each reason to refuse: the same card, an amount that is not positive, too little here, or too much there. Only after all checks pass, subtract from this card and add to `other`. Take `other` as `Card&`, so the real card changes.

## Writing The Solution

Make one `Card`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: subtracting first and then returning `false` when the receiver is full, which makes credits vanish.

**Check everything, then change everything.**
