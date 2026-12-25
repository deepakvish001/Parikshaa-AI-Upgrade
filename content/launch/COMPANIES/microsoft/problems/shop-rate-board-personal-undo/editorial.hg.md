## Samasya

**Aisa rate board banao jahan har clerk sirf apne changes undo aur redo kare.**

```text
Input        Output
11           OK
SET 1 5 40   OK
SET 2 5 45   BLOCKED
UNDO 1       OK
UNDO 2       40
PRICE 5      OK
UNDO 1       NONE
PRICE 5      BLOCKED
REDO 2       OK
REDO 1       OK
REDO 2       2
WHO 5
```

Clerk 2 ne item 5 ko clerk 1 ke baad badla, isliye `UNDO 1` block hai. Clerk 2 ke undo ke baad clerk 1 bhi undo kar sakta hai.

## Samasya samjho

- Change matlab ek successful `SET` ya `REMOVE`.
- Board har item ka latest active change dikhata hai.
- Undo aur redo clerk ke apne kram me hote hain, par ijazat item decide karta hai.

> **Note:** Ek global undo stack yahan galat hai: clerk wala kram aur item wala kram alag hain.

## Hal tak pahuncho

### Example 1: ek item jise do clerks chhoote hain

Clerk 7 item 2 ko 30 karta hai, clerk 8 use 35. `UNDO 7` block hai. `UNDO 8` ke baad price 30 hai, aur phir `UNDO 7` ke baad koi price nahi.

**Kyun ye example?** Isse dikhta hai ki wahi command abhi fail ho sakti hai aur baad me chal sakti hai.

### Brute force

Saare active changes ek list me rakho aur clerk ka latest aur item ka latest peeche se dhoondo. 120000 commands par ye arbon steps leta hai, kisi bhi language me bahut dheema.

### Optimal

Har change ka record banao jo usi item ke neeche wale change ko point kare. Har item sirf apna top record rakhta hai. Har clerk ke paas done records ka ek stack aur undone records ka ek stack hai. Undo tab chalta hai jab clerk ka aakhri done record apne item ka top ho. Redo tab jab item ka top theek wahi ho jise record point karta hai.

## Code likho

Ek `PriceBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-rate-board-personal-undo-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: records ki jagah prices compare karna. Do barabar prices phir bhi do alag changes hain.

**History ke do kram ko do structures chahiye: har user ke stacks aur har item ki chain.**
