## Samasya

**Kaunsi slips valid amounts hain, aur har ek aur unka total exact paise mein kya hai?**

```text
Input   Output
5       1250
12.5    700
__7__   INVALID
1e3     -5
-0.05   INVALID
.5      TOTAL 1945
```

Slip `12.5` 1250 banti hai, spaces wala `7` 700 aur `-0.05` -5. Baaki do ki shape galat hai, isliye kuch nahi jodte.

## Samasya samjho

- Sirf dono siron ke spaces maaf hain.
- Point ke baad ek digit ka matlab das paise wale digit hai.

> **Note:** `-0` valid hai aur `0` print hota hai, kyunki bigint mein minus zero nahi hota.

## Hal tak pahuncho

### Example 1: chhoti negative slip

Text -3.7 lo jiske aas paas spaces hain. Trim ke baad -3.7 hai: sign, ek digit aur ek decimal digit. Paise part 7, 70 banta hai, jude digits 370, aur sign se -370.

**Kyun ye example?** isme trim, padding aur sign ek saath dikhte hain.

### Brute force

Characters ek ek padho, yaad rakho ki sign, rupaye ya paise mein ho, aur kuch anjaan mile to reject karo. Sahi hai par lamba.

### Optimal

Text trim karo, phir poore text ko dono siron se bandhe pattern se match karo. Pattern sign, rupaye ke digits aur paise ke digits deta hai. Paise digits ko right side se do tak pad karo, rupaye digits se jodo aur string `BigInt` ko do. `Number` kabhi nahi banta, to kuch round nahi hota. Aakhir mein negate karo.

## Code likho

Input padho, `toPaise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * len) hai aur extra space O(len) hai.

Aam galti: `Number` ya `parseFloat` par bharosa karna ki kya valid hai, ya sign sirf rupaye wale hisse par lagana.

**Pehle shape ko strictly check karo, phir digits ko bina floating numbers ke badlo.**
