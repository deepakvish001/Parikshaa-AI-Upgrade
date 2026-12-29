## Problem

**Choose the next card to mail, space out the retries of each card, and set the hopeless ones aside.**

```text
Input      Output
14         try a
2 3 3      try b
add 0 a    try -
take 0     try a
busy 1     try -
add 2 b    try a
take 2     parked a
take 2
ok 3
take 3
busy 4
take 6
take 7
busy 9
parked 9
```

`a` fails at 1, 4 and 9. The first wait is 2, the second would be 4 but the cap makes it 3. The third failure uses up `tries`, so `a` is parked and nobody tries it again.

## Understand The Problem

- While a card waits, other cards go ahead. One busy mailbox does not stop the line.
- The wait grows, so a server that is ill gets fewer calls the longer it is ill.
- `busy` may pass with time; `wrong` never does. The two need different answers.

> **Note:** The delay starts at the time of the result, not at the time of the try or of the first failure.

## Coming Up With The Solution

### Example 1: a card with 4 tries

Take `first` 5, `cap` 12, `tries` 4. The card fails at 0, so it is ready at 5. It fails at 6: wait 10, ready at 16. It fails at 16: the wait would be 20, the cap makes it 12, ready at 28. It fails at 30: that is failure 4, and it is parked.

**Why this example?** It shows that 4 tries have only 3 waits between them, which is where a wrong count begins.

### Brute force

Keep the waiting cards in a list and search all of it at each take. With 2000 cards that is 2000 looks for one name.

### Optimal

Keep a heap ordered by ready time and then by a joining number. New cards, failed cards and cards that come back all join by one method, so the tie rule holds for all of them. A dictionary holds the failures of each card, and a plain list holds the parked ones in order.

## Writing The Solution

Make one `Retrier`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(log n) per call and the extra space is O(n).

Common mistake: Treating every failure alike. A wrong address then uses the mail server `tries` times for nothing, and the office learns of the mistake only after all the waits are over.

**Retry what time can mend, park what it cannot, and always leave a way back for a person.**
