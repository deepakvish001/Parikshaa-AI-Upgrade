## Samasya

**Saari rehearsals sabse kam dinon me lagao, koi insaan din me do baar nahi aur din me zyada se zyada k.**

```text
Input     Output
3 3 5 2   3
1 1       3 2 2 1 1
1 2
2 1
2 2
3 3
```

Kisi ki 2 se zyada rehearsals nahi, par halls ki wajah se 2 din me 5 me se sirf 4 aati hain, to jawab 3 hai.

## Samasya samjho

- `d` rehearsals wale insaan ko `d` din chahiye.
- Halls ko kam se kam `ceil(e/k)` din chahiye.
- Itne dinon ka koi bhi sahi plan chalta hai.

> **Note:** Pehle plan bana kar bade dinon ko tukdon me kaatna din barbaad karta hai.

## Hal tak pahuncho

### Example 1: chain par swap

Actor A sirf din 1 par khaali hai aur director B sirf din 2 par. B se din 1, 2, 1 wali rehearsals ka peecha karo. Is chain par dono din badalne se B ke liye din 1 khaali ho jaata hai. Chain kabhi A par wapas nahi aati.

**Kyun ye example?** Isse dikhta hai ki clash bina din badhaye theek hota hai.

### Brute force

3000 rehearsals ke saare din try karna exponential hai, aur pehla khaali din lene se lagbhag dugne din lag sakte hain.

### Optimal

`D` dono limits me se bada lo. Rehearsals ek-ek karke jodo. Actor aur director ka common khaali din na ho to har ek ka ek khaali din lo aur director se shuru hone wali chain par unhe swap karo; sides alternate hoti hain isliye wo actor tak nahi pahunchti. Ab koi clash nahi. Jab tak kisi din me `k` se zyada hain, kisi aur me kam hain. In do dinon ki rehearsals chains aur rings banati hain, aur ek chain me bhare din ki ek zyada hai. Use palatne se ek rehearsal udhar chali jaati hai.

## Code likho

Input padho, `planRehearsals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-rehearsal-days-limited-run]]

Time complexity O(e · (a + b + D)) hai aur extra space O((a + b) · D + e) hai.

Aam galti: colouring ke baad ruk jaana, jisse dinon me halls se zyada rehearsals reh jaati hain.

**Dono limits milkar kaafi hain, aur alternating chains saari marammat kar deti hain.**
