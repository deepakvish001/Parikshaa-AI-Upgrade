## Samasya

**Headline ke har letter ko `w` letters tak ke palindrome blocks se cover karo, kam se kam blocks me.**

```text
Input   Output
abcbc   3
3
```

`w = 3` par `abcbc` me `ab` ko ek saath lene wala koi block nahi, to `a` ko alag stamping chahiye, aur do overlapping blocks `bcbc` poora karte hain.

## Samasya samjho

- Stamp aisa palindrome hai jo headline me sach me aata hai.
- Overlap free hai, sirf coverage matter karta hai.
- Akela letter hamesha allowed hai.

> **Note:** Overlap free hone ki wajah se ye covering hai, string ko tukdon me kaatna nahi.

## Hal tak pahuncho

### Example 1: overlap banaam kaatna

`ababa` aur `w = 3` lo. Letters 1-3 par `aba` aur letters 3-5 par `aba` ek letter share karte hain, aur 2 stampings kaafi hain.

**Kyun ye example?** Isse dikhta hai ki doosra stamp pehle bina chhape letter se pehle bhi shuru ho sakta hai.

### Brute force

Saare palindrome blocks likho aur har prefix ke liye kam se kam stamps ki table bharo, jo quadratic se kaafi zyada time hai.

### Optimal

Ek centre ka patla palindrome chaude wale se baad me shuru hota aur pehle khatam hota hai, to sirf sabse chauda allowed wala kaam ka hai. Mirrored radius dobara use karke har centre ka sabse lamba palindrome nikalo, phir use dono taraf se `w` tak kaato, isse parity bani rehti hai. Har start ke liye sabse door ka end likho. Left se right chalo aur ab tak ka sabse door end rakho; jab scan chhape hue border par pahunche, ek stamp lagao aur border wahan le jao.

## Code likho

Input padho, `fewestStamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-mirror-stamps-for-headl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: lambe palindrome ko theek `w` letters par kaatna, jo us centre ka palindrome ho hi nahi sakta.

**Palindromes ko intervals banao, phir greedy se cover karo.**
