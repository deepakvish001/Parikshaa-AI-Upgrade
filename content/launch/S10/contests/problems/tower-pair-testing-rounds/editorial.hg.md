## Samasya

**Kam se kam rounds batao jisme towers ki har jodi ek baar test ho jaaye.**

```text
Input   Output
3       3
4 2     15
6 1     0
1 3
```

4 towers se 6 jodiyan banti hain aur 2 tests aate hain, to 3 rounds. 6 towers se 15 jodiyan aur sirf 1 kit, to 15 rounds. 1 tower ki koi jodi nahi, to 0.

## Samasya samjho

- Kul `n * (n - 1) / 2` tests hain.
- Ek round me zyada se zyada `c` tests aate hain.
- Ek round me zyada se zyada `n / 2` tests bhi (neeche round), kyunki har test do alag towers leta hai.

> **Note:** Jawab 5 * 10^17 ke aas paas ja sakta hai, isliye 64-bit number lo.

## Hal tak pahuncho

### Example 1: bahut kits aur towers ki odd ginti

3 towers aur 10 kits lo. 3 jodiyan hain. Ek round me sirf 1 test aata hai, kyunki do tests ko 4 towers chahiye. To jawab 3 rounds hai.

**Kyun ye example?** Kits bahut lagti hain, par asli limit towers hain.

### Brute force

Test ho chuki jodiyon ka set rakho aur sab mumkin rounds tab tak try karo jab tak har jodi ho na jaaye. Sets ki ginti har nayi jodi par double hoti hai, isliye ye karib 6 towers tak hi chalta hai.

### Optimal

Maano `p = min(c, n / 2)`. Koi bhi plan ek round me `p` se zyada tests nahi kar sakta, to kam se kam `pairs / p` rounds (upar round) chahiye. Itne kaafi bhi hain. Saari jodiyon ko aise groups me baanta ja sakta hai jinme koi tower repeat na ho, jaise round-robin matches schedule hote hain, aur rounds ke beech tests shift karke sab rounds lagbhag barabar kiye ja sakte hain.

## Code likho

Input padho, `testRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tower-pair-testing-rounds-run]]

Time complexity O(1) per case hai aur extra space O(1) hai.

Aam galti: sirf `c` se divide karna, ya upar round karna bhool jaana.

**Kaam gino, dekho ek round me kitna aata hai, aur check karo ki wo bound mil sakta hai.**
