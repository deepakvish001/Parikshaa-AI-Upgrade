## Samasya

**Har sawaal ke liye wo pehla din nikaalo jab range ke andar lagataar number wale k posts linked hon.**

```text
Input   Output
5 4 3   2 2 4
1 3
3 2
4 5
3 4
1 5 2
1 5 3
3 5 3
```

Din 2 par 3 ka 2 se aur isliye 1 ka 2 se judna hota hai. Isse length 2 aur 3 ki runs banti hain. Run 3, 4, 5 ko din 4 wala tunnel chahiye.

## Samasya samjho

- Linked matlab kisi bhi post se hokar jude, range ke bahar wale bhi.
- k posts ke number lagataar hone chahiye.
- Din tab ginte hain jab us din ka tunnel khul chuka ho.

> **Note:** Lagataar posts ka group tabhi linked hai jab uski har padosi jodi linked ho.

## Hal tak pahuncho

### Example 1: ek jodi jo door ke post se judti hai

Din 1 par tunnel 1-5 aur din 2 par 5-2 lo. Posts 1 aur 2 din 2 par judte hain, jabki unke beech koi tunnel nahi. Union forest me unke path par din 1 aur 2 hain, aur bada wala is jodi ka jawab hai.

**Kyun ye example?** Judne ka din path se aata hai, seedhe tunnel se nahi.

### Brute force

Har sawaal ke liye tunnels ek-ek karke jodo aur har baar range scan karo. Ye O(q·m·n) hai, 30000 par namumkin.

### Optimal

d[i] wo din ho jab i aur i+1 judte hain. Union by size se, bina path compression, ek forest banao aur har edge par uske banne ka din likho. Forest uthla rehta hai, aur do posts ke path ka sabse bada din unke judne ka din hai. Ab sawaal sabse chhota D poochhta hai jisme jagah l se r-1 me lagataar k-1 values D se zyada na hon. Persistent segment tree me jagahon ko d ke order me on karo, aur prefix, suffix aur andar ki best run rakho. Versions par binary search karke range ki longest run poochho.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-day-neighbour-numbers-ar-run]]

Time complexity O((m + n + q log n) log n) hai aur extra space O(n log n) hai.

Aam galti: k-1 ki jagah k jagahon ki run dhoondhna.

**Badhte graph ko judne ke dinon ke ek array me badlo, phir us array me dhoondho.**
