## Samasya

**Batao ki di hui bottom row se pyramid poora ban sakta hai ya nahi.**

```text
Input   Output
ABCA    YES
6
ABD
BCE
CAB
DEA
EBC
ACD
```

ABCA ke upar har jodi ka ek niyam hai, jisse DEB banti hai. DEB ke upar jodiyan A aur C deti hain. AC ke upar niyam D deta hai, ek akela block.

## Samasya samjho

- Niyam me order maayne rakhta hai: jodi AB aur jodi BA alag hain.
- Ek jodi kai rang de sakti hai, aur har jagah apna chunaav khud karti hai.
- Har row neeche wali row se ek block chhoti hai.

> **Note:** Padosi jagahen neeche ka ek block share karti hain, isliye upar unke chunaav jude hote hain.

## Hal tak pahuncho

### Example 1: ek chunaav wali chhoti row

Bottom BAB lo, niyam BAC, BAD, ABE aur DEA. Jodi BA se C ya D, aur AB se E aata hai. Row CE ka koi niyam nahi, to wapas jaakar D lo. Row DE ka niyam hai, jo A deta hai.

**Kyun ye example?** Pehla chunaav theek dikhta hai phir bhi ek row upar fail hota hai, isliye search ko peeche aana padta hai.

### Brute force

Har level ke liye possible rows ka poora set banao. Ye sahi hai, par bahut chunaav hon to sets bahut bade ho jaate hain, aur time tab bhi lagta hai jab pehla raasta hi jeet jaata.

### Optimal

Depth first search karo. Upar wali row block dar block banao, aur poori hone par us par recursion karo. Agar kisi row ke upar se top tak nahi pahunch sakte, to wo row jab bhi aaye yahi hoga, isliye use fail rows ke set me rakho. Tab har row zyada se zyada ek baar explore hoti hai.

## Code likho

Input padho, `canTop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mela-clay-block-pyrami-run]]

Time complexity O(5^(2n)) in the worst case, far less in practice hai aur extra space O(5^n) hai.

Aam galti: har jagah ke liye rangon ka alag set rakhna. Wo aise chunaav mila deta hai jo saath nahi ho sakte, aur zyada YES bolta hai.

**Sirf jo chala wo nahi, jo fail hua wo bhi yaad rakho.**
