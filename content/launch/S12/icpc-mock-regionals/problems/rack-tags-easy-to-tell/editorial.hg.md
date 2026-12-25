## Samasya

**Har order ke liye uske hisse ki wo cycles gino jinka tag wahan kisi aur tag ke paas nahi.**

```text
Input     Output
4 3 1     2 2 3
5 9 6 2
1 4
1 2
2 4
```

Pehle order me, positions 1 se 4, tags 5 aur 6 ek doosre ko confuse karte hain, baaki clear hain.

## Samasya samjho

- Confusable matlab difference zyada se zyada `d`, barabar tags bhi.
- Sirf hisse ke andar ki cycles ginti hain.

> **Note:** Kuch badalta nahi, to orders kisi bhi kram me answer ho sakte hain.

## Hal tak pahuncho

### Example 1: ek alag tag ke dono taraf do barabar tags

Tags 4, 9, 4 aur d = 0. Cycle 1 ka sabse paas judwa position 3 par hai, to wo tab clear hai jab r 3 se chhota ho. Cycle 3 tab clear hai jab l 1 se bada ho. Cycle 2 har us hisse me clear hai jisme wo hai.

**Kyun ye example?** Isse dikhta hai ki har cycle ke apne achhe (l, r) jode hain.

### Brute force

Har hisse me saare pairs compare karo. Har hisse par ek hi pass bhi 40000 orders ke liye karib 10^9 steps hai.

### Optimal

Tag values par har value ki aakhri position max tree me rakho; a_i - d se a_i + d tak poochne se baayein ki sabse paas confusable position L milti hai. Daayein se yahi karke R nikaalo. Cycle i theek L < l <= i aur i <= r < R ke liye clear hai. Ye ek rectangle hai. l ko baayein se daayein chalao: l = L + 1 par [i, R - 1] ke har r me 1 jodo, l = i + 1 par hatao. Is l wala order Fenwick tree se apne r ki value padhta hai.

## Code likho

Input padho, `clearTags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rack-tags-easy-to-tell-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sorted tag order wale padosi ko hi check karna, jabki position me sabse paas wala matter karta hai.

**Ye gino ki ek element kin queries ko serve karta hai, ye nahi ki query me kaun se elements hain.**
