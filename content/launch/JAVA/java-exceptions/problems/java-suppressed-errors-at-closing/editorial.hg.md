## Samasya

**Saare gates band karke bhi har error kaise bachayein, pehli sabse upar?**

```text
Input       Output
3           closed 3: gate 3, gate 1
3 0 1 0 1   closed 2: train, gate 1
2 1 1 0     closed 2: ok
2 0 0 0
```

Pehli train mein gates 3, 2, 1 order mein band hote hain. Gate 3 pehle atakta hai aur main error banta hai, gate 1 usse jud jaata hai.

## Samasya samjho

- Closing gate `k` se gate 1 tak hoti hai.
- Train ki dikkat kisi bhi closing se pehle hoti hai, isliye ho to wahi main error hai.

> **Note:** atakne ke baad bhi har gate band hota hai.

## Hal tak pahuncho

### Example 1: do jam

3 gates lo jahan 1 aur 2 atakte hain aur train theek hai. Body normal khatam hoti hai. Gate 3 chupchap band hota hai. Gate 2 `gate 2` throw karta hai, aur ab ye bahar ki taraf ja rahi hai. Raaste mein gate 1 band hota hai aur `gate 1` throw karta hai; Java ise `gate 2` mein jod deta hai. Line hai `closed 3: gate 2, gate 1`.

**Kyun ye example?** isse dikhta hai ki main error close se bhi aa sakti hai.

### Brute force

Ulte loop mein har gate ke close ke aas paas `try` `catch` lagao, pehli exception yaad rakho aur baad wali ke liye `addSuppressed` call karo. Chalta hai, par lamba hai aur koi hissa aasaani se bhool jaata hai.

### Optimal

try-with-resources ye hisaab pehle se rakhta hai. Block throw kare aur phir `close()` bhi, to block wali exception aage jaati hai aur close error uske andar rakhi jaati hai. Block theek khatam ho to close error normal throw hoti hai. Khud ko call karne wale method se har gate ka ek `try`, ek ke andar ek, rakho. Har bahari level wahi main exception dekhta hai aur apna jam usme jodta hai, isliye list closing order mein banti hai.

## Code likho

Input padho, `run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total gates) hai aur extra space O(k) hai.

Aam galti: `finally` block mein close karna, jahan nayi exception purani ko hata deti hai aur purani kho jaati hai.

**try-with-resources pehli error bachata hai; finally use phenk sakta hai.**
