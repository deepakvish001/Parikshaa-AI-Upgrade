## Samasya

**Jab har pul repeat hoti khidkiyon me hi khula ho, to gaon `n` tak sabse pehla minute nikaalo.**

```text
Input          Output
3 3            14
1 2 3 5 5
2 3 4 6 4
1 3 15 15 30
```

Gaon 2 minute 3 par milta hai. Pul 2-3 ka khula hissa 0 se 6 hai, usme 3 se 7 ka safar nahi aata, to minute 10 tak ruko aur 14 par pahuncho. Seedha pul 15 par pahunchata hai.

## Samasya samjho

- Poora safar ek khule hisse ke andar hona chahiye.
- Theek band hone ke minute par pahunchna chalta hai.
- `w > a` wala pul bekaar hai.

> **Note:** Time 32-bit se bada ho sakta hai, isliye 64 bits lo.

## Hal tak pahuncho

### Example 1: pul par ek intezaar

Ek pul lo jisme `a = 8`, `b = 4` aur `w = 5`. Minute 2 par safar 7 par khatam hota hai, khule hisse me, to abhi chalo. Minute 6 par wo 11 par khatam hota, jab pul band hai. Agla khula hissa 12 se hai, to 17 par pahuncho.

**Kyun ye example?** Isme ek achha arrival aur ek bura arrival dono hain.

### Brute force

Saare puls par arrival minutes behtar karte raho jab tak kuch na badle. Ulti order me likhi lambi chain me hazaaron passes lagte hain, bahut slow.

### Optimal

Kisi gaon par jaldi pahuncho to ruk kar wo sab kar sakte ho jo der wala karta. Isliye har gaon ka sabse pehla arrival hi kaam ka hai, aur Dijkstra lagta hai. Minute `t` se `r = t mod (a+b)` lo. `r + w ≤ a` ho to abhi chalo. Nahi to agle cycle par, `t - r + a + b`. Padosi ke liye `start + w` push karo.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flood-bridges-open-window-cros-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sirf ye dekhna ki shuru me pul khula hai. Safar band hone se pehle khatam bhi hona chahiye.

**Jab rukna allowed ho, to time par nirbhar raaste par bhi Dijkstra chalta hai.**
