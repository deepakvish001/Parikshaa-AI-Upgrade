## Samasya

**Saare ordered pairs ki sabse chhoti allowed trips ka jod batao, aur bina trip wale pairs gino.**

```text
Input   Output
4       10 4
.F..
F.F.
.F.G
..G.
```

Junction 1 se sirf 2 tak flyover jaata hai, aur 2 se koi ground road nahi, to 1 ek hi junction tak pahunchta hai. Baaki starts 4, 2 aur 3 dete hain.

## Samasya samjho

- Roads one-way hain; `road[i][j]` se `road[j][i]` ka kuch pata nahi chalta.
- Trip ek junction par dobara aa sakti hai. Kabhi kabhi aana hi padta hai.
- Sirf flyover ke baad flyover mana hai. Ground ke baad ground theek hai.

> **Note:** Trip `n - 1` roads se lambi ho sakti hai, kyunki state sirf junction nahi hai.

## Hal tak pahuncho

### Example 1: wapas aakar aage badhna

Flyover 1 se 2 aur 2 se 4 lo, aur ground roads 2 se 3 aur 3 se 2. Learner flyover se 2 par aata hai aur turant doosra flyover nahi le sakta. To wo 3 jaata hai, ground se 2 par lautta hai, aur ab flyover se 4 jaata hai. Trip me 4 roads hain, aur junction 2 do baar aata hai.

**Kyun ye example?** Jo search junction 2 ko ek hi baar dekhe, wo kahegi ki 4 tak pahunch nahi sakte.

### Brute force

Har start aur dono states ke liye saare agle junctions try karo. Ye 800 · 1600 · 800, yaani karib ek billion baar dekhna hai.

### Optimal

Har junction ki do states hain: free, ya abhi flyover se aaya. Free wo sab kar sakti hai jo doosri karti hai, isliye agar free pehle ya usi level me dikh chuki ho to doosri ko chhodo. Har junction ki dono tarah ki roads ko bit rows me rakho. Level ke liye uski states ki rows ka OR lo, phir dekhe hue bits hatao. Naye junctions ek saath mil jaate hain, ek baar me 64. Ek start me har state ek baar khulti hai, isliye kharcha `n^3 / 64` hai.

## Code likho

Input padho, `learnerTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:learner-driver-flyover-after-f-run]]

Time complexity O(n^3 / 64 + n^2) hai aur extra space O(n^2 / 64) hai.

Aam galti: dono states ke liye ek hi "seen" nishaan rakhna.

**Level ki rows ka OR lo, dekhe hue hatao, aur sirf naye vertices bachte hain.**
