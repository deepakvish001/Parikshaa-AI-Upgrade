## Samasya

**Tape ke un alag tukdon ko gino jinka airtime `lo` aur `hi` ke beech hai.**

```text
Input   Output
-.-.    4
1 4
```

Tape me range ke andar `.`, `-`, `-.` aur `.-` hain. Har lamba tukda 4 se zyada units leta hai.

## Samasya samjho

- Tukda ek substring hai, yaani kisi suffix ka prefix.
- Tukda lamba hone par airtime sirf badhta hai, to ek start ki sahi lengths ek hi range banati hain.
- Barabar tukde ek baar gine jaate hain.

> **Note:** Jawab 5 billion ke paas ja sakta hai, to 64-bit integer lo.

## Hal tak pahuncho

### Example 1: teen dots wali tape

Tape `...` lo, lo 2 aur hi 3 ke saath. Sorted suffix `.`, `..`, `...` hain aur LCP 0, 1, 2. Pehle suffix ki koi sahi length nahi. Doosra length 2 jodta hai. Teesre ki sahi lengths 2 aur 3 hain, par 2 gini ja chuki hai, to wo 1 jodta hai. Jawab 2 hai.

**Kyun ye example?** Har suffix pichhle wale ka hissa dohrata hai, to dikhta hai ki LCP repeat kaise hataata hai.

### Brute force

Har tukda kaato aur sahi walon ko set me daalo. 100000 signals ki tape me karib 5 billion tukde hain, ye poora nahi ho sakta.

### Optimal

Sorted suffix order me har alag substring ek baar naye prefix ki tarah aata hai: position p wala suffix `lcp[p]` se badi lengths laata hai. Two pointers har start ki pehli aur aakhri sahi length dete hain, kyunki baad wale start ko pehle wale end ki zarurat nahi padti. Phir har suffix apni range ki wo lengths jodta hai jo `lcp[p]` se badi bhi hain.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:morse-pieces-within-airtime-li-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: range ke size me se LCP ghata dena. Repeat hui lengths range se chhoti ho sakti hain, tab kuch nahi hatana chahiye.

**LCP repeats ko neeche se hataata hai, to range ko bhi neeche se kaato.**
