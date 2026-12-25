## Samasya

**Text ka sabse chhota tukda dhundo jisme word subsequence ke roop me ho.**

```text
Input        Output
axbxcabycz   abyc
abc
```

axbxcabycz padhte hue abc pehli baar pehle c par poora hota hai, jo 5 letters ka axbxc deta hai. Agli khoj 4 letters ka abyc deti hai, aur isse chhota kuch nahi.

## Samasya samjho

- Jawab text ka ek joda hua tukda hai.
- Word ke letters apne kram me rehte hain, par beech me doosre letters ho sakte hain.
- Pehle sabse chhota, phir sabse baayan; aisa tukda na ho to `-`.

> **Note:** Pehle matched letter se shuru hone wala hissa aksar zyada lamba hota hai. Us letter ki baad wali copy usi end ke saath chhota hissa de sakti hai.

## Hal tak pahuncho

### Example 1: pehla letter dobara aata hai

Text `mxmynp` aur word `mn` lo. Aage chalne par m jagah 1 par aur n jagah 5 par milta hai. Jagah 5 se peeche chalo to pehla m jagah 3 par milta hai. To hissa `myn` hai, 5 ki jagah 3 letters. Agli forward khoj jagah 4 se shuru hoti hai aur koi m nahi milta.

**Kyun ye example?** Isse dikhta hai ki ek forward scan kyun kaafi nahi aur backward scan kya sudharta hai.

### Brute force

Har tukda check karo, sabse chhote se. 20000 letters ke karib 200 million tukde hain, aur har check tukda dobara padhta hai.

### Optimal

Word par pointer rakh kar aage scan karo jab tak wo poora na ho. Wo jagah sabse jaldi wala end hai. Wahan se peeche scan karo aur word ko aakhri letter se milao; jahan pehla letter mile wahi sabse der wali shuruaat hai. Hissa strictly chhota ho to rakho. Shuruaat ke theek baad se dobara shuru karo, taaki overlap wale hisse bhi dikhen.

## Code likho

Input padho, `smallestPart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shortest-register-part-run]]

Time complexity O(n · m), m is the length of word hai aur extra space O(1) besides the strings hai.

Aam galti: mile hue hisse ke end ke baad se dobara shuru karna. Chhota hissa uske andar se shuru ho sakta hai.

**Aage wala scan end dhundta hai, peeche wala shuruaat kasta hai, aur agla round ek kadam baad se shuru hota hai.**
