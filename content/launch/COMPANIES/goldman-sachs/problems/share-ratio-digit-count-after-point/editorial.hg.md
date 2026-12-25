## Samasya

**Batao ki `p / q` ke point ke baad pehle `k` digits me digit `d` kitni baar aata hai.**

```text
Input      Output
1 7 1 10   2
```

1/7 me block 142857 dohrata hai. 10 jagah me ek poora block aur phir 1428 aata hai, to digit 1 do baar milta hai.

## Samasya samjho

- Sirf point ke baad ke digits gine jaate hain, to `p % q` se shuru kar sakte ho.
- Jo division khatam ho jaata hai, uske bhi digits hote hain: saare zero.
- `k` aur jawab 10^18 tak ja sakte hain, isliye 64-bit type lo.

> **Note:** Agla digit aur uske baad ke saare digits sirf abhi ke remainder par depend karte hain.

## Hal tak pahuncho

### Example 1: cycle se pehle wale digits

1/6 lo. Remainder 1 se digit 1 aata hai aur remainder 4 banta hai. Remainder 4 se digit 6 aata hai aur phir 4 hi banta hai. To digit 1 ek baar aata hai, phir 6 hamesha dohrata hai. Digit 6 aur `k = 9` ke liye ginti 8 hai.

**Kyun ye example?** Pehla digit cycle ka hissa nahi hai, aur zyadatar log yahi case bhool jaate hain.

### Brute force

`k` baar divide karke gino. `k` 10^18 ke paas ho to ye kai saalon tak chalega.

### Optimal

Remainders sirf `q` ho sakte hain, to `q` steps ke andar koi wapas aata hai. Har remainder ki pehli position aur har position tak `d` ki chalti ginti rakho. Remainder lautne par uski pehli position se aage ke digits cycle hain. Jawab hai cycle se pehle ki ginti, plus poore rounds gunaa ek round ki ginti, plus adhoore round ki ginti. Teeno chalti ginti se milte hain.

## Code likho

Input padho, `countDigit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:share-ratio-digit-count-after-run]]

Time complexity O(min(k, q)) hai aur extra space O(q) hai.

Aam galti: Poore hisse ko cycle maan lena, ya rounds ki ginti 32-bit integer me rakhna.

**Kam states wala process dohrata hi hai, aur tab bada `k` muft ho jaata hai.**
