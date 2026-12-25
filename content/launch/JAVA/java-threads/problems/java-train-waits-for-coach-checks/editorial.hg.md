## Samasya

**Ek thread har coach ke check hone tak kaise ruke?**

```text
Input   Output
1       2
3 3     1
2 4     0 go 5
1 0
3 1
```

Latch `3` se shuru hota hai aur har naya coach use ghatata hai, to station master teesri report ke baad nikalta hai.

## Samasya samjho

- Pehli report aane par station master pehle se intezaar mein hota hai.
- Dobara report se na ginti badalti hai na total.

> **Note:** latch sirf `countDown` ki calls ginta hai.

## Hal tak pahuncho

### Example 1: dohraya hua coach

Do coaches lo. Coach `1` `7` report karta hai: naya hai, to `7` jodo aur latch `1` karo. Coach `1` `9` report karta hai: set mein pehle se hai, kuch mat karo. Coach `2` `1` report karta hai: `1` jodo, latch `0` karo, aur master `8` ke saath jaagta hai.

**Kyun ye example?** set ke bina doosri report latch khol deti jabki coach `2` check nahi hua.

### Brute force

Master loop mein poochta rahe ki kitne coaches check hue, jab tak ginti `k` na ho. Checkers ke kaam ke dauraan processor jalta rehta hai.

### Optimal

`new CountDownLatch(k)` banao. `report` mein concurrent set par `seen.add(coach)` sirf pehli report par `true` deta hai, chahe do threads ek saath poochhein. Tabhi faults jodo aur `countDown()` karo. `waitAndTotal` mein `await()` ginti `0` hone tak sota hai, aur aakhri `countDown()` se pehle ka sab kaam jaagne wale thread ko dikhta hai. Faults latch ghatane se pehle jodo.

## Code likho

Ek `Departure` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(k) hai.

Aam galti: har report par ghatana; dohrayi reports se train jaldi nikal jaati hai.

**Latch ek hi baar khulta hai, utne countdown ke baad jitne aap hone do.**
