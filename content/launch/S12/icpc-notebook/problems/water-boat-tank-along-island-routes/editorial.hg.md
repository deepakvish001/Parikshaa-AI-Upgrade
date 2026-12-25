## Samasya

**Path ke har island ko kram se serve karne ke baad kitna paani bachta hai, jabki island numbers badalte rehte hain.**

```text
Input     Output
3 3 10    8
8 -5 3    10
1 2       0
2 3
1 1 3 4
1 3 1 4
1 2 2 3
```

Capacity 10 aur line me islands 8, -5, 3 hain. Island 1 se 4 litres ke saath shuru karo to 10, phir 5, phir 8. Island 3 se shuru karo to aakhir me 10.

## Samasya samjho

- Spring C se upar nahi bharta aur gaon level ko 0 se neeche nahi le jaata.
- Wahi path ulta chalne par jawab alag ho sakta hai.
- Type 2 operation ek island ka number badal deta hai.

> **Note:** Ek island ka function hai "d jodo, phir 0 aur C ke beech rakho".

## Hal tak pahuncho

### Example 1: do islands, do kram

Capacity 10, ek 8 ka spring aur 5 ka gaon, paas me 6 litres. Pehle spring to 10, phir 5. Pehle gaon to 1, phir 9. Dono baar numbers ka total 3 hai, phir bhi jawab alag hain.

**Kyun ye example?** Isse dikhta hai ki na numbers ka sum kaafi hai, na uska clamp.

### Brute force

Path nikaalo aur chalo. Path me 16000 islands ho sakte hain aur operations 16000 hain, yaani karib 260 million steps.

### Optimal

Do clamped additions lagane se phir ek hi banta hai: `a1 + a2` jodo, pehle ke low aur high ends a2 se khiskao aur doosre se clamp karo. To islands ka segment bas teen numbers hai. Heavy-light decomposition path ko O(log n) runs me kaatti hai. u se upar chadhne me node ka neeche-se-upar wala version lagta hai, v ki taraf utarne me upar-se-neeche wala, aur utarne wali runs meeting island se neeche ki taraf lagti hain.

## Code likho

Input padho, `tankLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-boat-tank-along-island-r-run]]

Time complexity O(n + q · log^2 n) hai aur extra space O(n) hai.

Aam galti: sirf ek direction rakhna, ya utarne wali runs ko usi kram me lagana jisme wo mili thi.

**Jab path query kram par tikti ho, to dono kram store karo.**
