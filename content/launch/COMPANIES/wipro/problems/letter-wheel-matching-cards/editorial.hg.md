## Samasya

**Turn aur rearrange ke baad match karne wale cards ke pairs gino.**

```text
Input   Output
5       2
abb
ddc
ccd
ab
yx
```

abb ko do baar turn karne se cdd milta hai, jo ddc ke letters hain. ab aur yx 23 turns ke baad match karte hain. ccd me chhota letter do baar aur agla ek baar hai, aisa koi aur card nahi. To 2 pairs hain.

## Samasya samjho

- Ek turn card ke saare letters ek saath badalta hai.
- Rearrange ka matlab letters ka order matter nahi karta.
- Wheel gol hai, to `z` se `a` aata hai.

> **Note:** 100000 cards par jawab 5 billion ke paas ja sakta hai.

## Hal tak pahuncho

### Example 1: wheel ke ant ke paar ek match

`zza` aur `bba` lo. Pehle me do `z` aur ek `a` hai. Ek turn se do `a` aur ek `b` milta hai. `bba` me do `b` aur ek `a` hai. `zza` ko do baar turn karo to `bbc`, yaani do `b` aur ek `c`, `a` nahi. Koi turn kaam nahi karta, to match nahi. Ab `bba` ki jagah `aab` lo: `zza` ka ek turn `aab` deta hai, to match hai.

**Kyun ye example?** Isse dikhta hai ki `z` ke baad `a` aata hai, aur kaunsa letter double hai ye matter karta hai.

### Brute force

Har pair ke liye saare 26 turns try karke milao. 100000 cards me karib 5 billion pairs hain, bahut slow.

### Optimal

Har card ko 26 counts ki tarah likho. Ek turn is list ko ek jagah rotate karta hai. To match karne wale cards ki lists ek doosre ka rotation hain. Ek tay rotation ko key banao, jaise sabse bada. Har card ke liye pehle aaye same key wale cards ki ginti jodo, phir key rakh lo.

## Code likho

Input padho, `matchingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:letter-wheel-matching-cards-run]]

Time complexity O(total length + n · 26²) hai aur extra space O(n · 26) hai.

Aam galti: sabse chhote letter ko `a` banana. `az` ke liye ye `az` hi rakhta hai, jabki `az` ka match `ab` bhi hai.

**Kisi badlaav me ek jaisi cheezon ko group karna ho, to har ek ko ek standard roop do.**
