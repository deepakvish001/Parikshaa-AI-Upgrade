## Samasya

**Tree par walks ke jawab do, jahan har chamber number jodta hai aur load 0 se `c` ke beech rehta hai, aur numbers badalte hain.**

```text
Input       Output
4 10 4      10
4 -7 8 -2   7
1 2         8
2 3
2 4
2 1 3 5
2 3 1 5
1 2 -20
2 1 3 5
```

Wahi teen chambers ek taraf 10 aur doosri taraf 7 dete hain, to direction matter karti hai.

## Samasya samjho

- Chamber ek function hai: `x → min(c, max(0, x + a))`.
- Har chamber ke baad clamp hota hai, to seedha path sum galat hai.
- Walk milne wale chamber tak upar jaati hai aur phir neeche.

> **Note:** Poore hisse ki limits seedhi 0 aur c nahi hoti.

## Hal tak pahuncho

### Example 1: do chambers dono order me

`c = 10`, chambers 8 aur −5, load 6 lo. Pehle 8 phir −5 me load 10 aur phir 5 hota hai. Ulte order me 1 aur phir 9.

**Kyun ye example?** Wahi numbers alag load dete hain, to har hisse ko dono directions chahiye.

### Brute force

Har raaste par chamber-by-chamber chalo. Lambe path par 25000 walks ho to karodon steps lagte hain.

### Optimal

Ek clamped add ke baad doosra lagao to phir `x → min(hi, max(lo, x + add))` hi milta hai. Naya add jod hai, aur nayi limits purani limits ko doosre function me daal kar milti hain. To segment tree har hisse ka function rakh sakta hai. Tree ko heavy paths me baanto, to walk me lagbhag `log n` hisse hote hain. Har node neeche aur upar dono direction me rakho. `u` side ke hisse chadhte hue lagao, aur `v` side ke baad me, upar se neeche. Badlaav ek leaf aur uske upar ke nodes update karta hai.

## Code likho

Input padho, `foragerLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forager-load-on-comb-tree-walk-run]]

Time complexity O((n + q · log n) · log n) hai aur extra space O(n) hai.

Aam galti: `v` side ke hisse usi order me lagana jisme wo mile.

**Jab path ka jawab order par nirbhar ho, to dono directions rakho aur tukde order me lagao.**
