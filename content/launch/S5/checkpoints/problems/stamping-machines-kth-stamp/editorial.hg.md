## Samasya

**Saare thappe time aur machine number ke kram me rakho aur k-waan batao.**

```text
Input   Output
2 5     7 2
1 2 1
3 4 0
```

Machine 1 pehle 2, phir 3, phir 4 second rukti hai. Machine 2 hamesha 4 second. Milane par 1, 3, 3, 6, 7 milta hai, aur paanchwan machine 2 ka hai.

## Samasya samjho

- Wait ek baar use hone ke baad `g` badhta hai.
- Barabar second machine number se lagte hain.
- Values 32 bit se bahar ja sakti hain, to 64-bit type lo.

> **Note:** Har machine ke apne times sirf badhte hain, to uske thappe ulte kram me nahi aate.

## Hal tak pahuncho

### Example 1: dheemi hoti machine aur ek steady machine

Machine 1 me a=2, d=1, g=2 aur machine 2 me a=4, d=2, g=0 lo. Machine 1 seconds 2, 3, 6 par, machine 2 seconds 4, 6 par thappa lagati hai. Chautha thappa second 6 par machine 1 ka hai.

**Kyun ye example?** Dono ke waits alag hain, aur second 6 par tie hai jise machine number suljhata hai.

### Brute force

k thappon me se har ek ke liye saari n machines me sabse pehla dhoondho. Sabse badi limit par ye 4 · 10^9 operations hain.

### Optimal

Har machine ka sirf agla thappa hi poori list ka agla ho sakta hai. Unhe second aur phir machine ke hisaab se min-heap me rakho. Sabse chhota pop karo, wahi abhi ka thappa hai, aur usi machine ko second plus wait par push karo, phir uska wait g se badhao. k pops ke baad jawab mil jaata hai.

## Code likho

Input padho, `kthStamp` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stamping-machines-kth-stamp-run]]

Time complexity O((n + k) log n) hai aur extra space O(n) hai.

Aam galti: wait ko jodne se pehle badha dena, ya time ko 32-bit integer me rakhna.

**Kai badhti lists milani hon to har list ka sirf pehla item heap me rakho.**
