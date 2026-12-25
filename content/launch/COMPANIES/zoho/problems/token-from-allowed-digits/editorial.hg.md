## Samasya

**Sirf di gayi digit keys se bana `k`-va positive number nikalo.**

```text
Input     Output
135 100   5151
```

Keys `135` se teen digits tak 39 tokens hain, to token 100 me chaar digits hain. Conversion right se digits 1, 5, 1, 5 deta hai, jo `5151` padha jaata hai.

## Samasya samjho

- `keys` badhte kram me hai, to key ka index hi uska rank hai.
- Chhote numbers hamesha chhote hote hain, to value ka kram pehle length ka kram hai.
- `0` key hai ya nahi, isse ginti badal jaati hai.

> **Note:** `k` 10^18 tak ho sakta hai, to 64-bit integers lo, aur JavaScript me `BigInt`.

## Hal tak pahuncho

### Example 1: do keys, zero ke saath aur bina

Keys `04` se tokens 4, 40, 44, 400 hain. `k = 3` ke liye 3 ko base 2 me likho: `11`, jo `44` banta hai. Keys `46` se tokens 4, 6, 44, 46 hain. `k = 4` ke liye: 3 ka remainder 1, key 6, phir k 1; 0 ka remainder 0, key 4, phir k 0. Jawab `46`.

**Kyun ye example?** Dono sets ka size ek hai par niyam do alag chahiye.

### Brute force

1, 2, 3 aur aage check karo aur sirf chalne wali keys wale gino. Jawab me 60 digits ho sakte hain, to ye kabhi khatam nahi hota.

### Optimal

`d` keys ki ginti maano. Agar `0` key hai, to 0 ko milakar tokens theek base `d` ke saare numbers hain in symbols me, kram se, isliye token `k` base `d` me `k` hi hai. Agar `0` key nahi hai, to khaali digit nahi hota: digits 1 se `d` tak chalte hain. 1 ghatao, remainder ko aakhri key ka index banao, `d` se divide karo, aur `k` 0 hone tak dohrao.

## Code likho

Input padho, `kthToken` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-from-allowed-digits-run]]

Time complexity O(log k) hai aur extra space O(log k) hai.

Aam galti: dono tarah ke key sets par ek hi niyam lagana.

**Zero digit ke bina wale base me har division se pehle ghatana padta hai.**
