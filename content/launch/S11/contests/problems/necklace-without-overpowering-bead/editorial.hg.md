## Samasya

**Wo raaste gino jinka kul wazan sabse bade wazan ke dugne se zyada ho.**

```text
Input       Output
5           3
3 2 2 5 1
1 2
2 3
3 4
4 5
```

Bead 1 se shuru hone wale teen raaste pass hote hain. Raasta 2 se 5 theek barabari par hai, isliye nahi ginta.

## Samasya samjho

- Balanced hone ke liye kam se kam teen moti chahiye.
- Condition me jod aur maximum dono hain.
- Ginti 32 bits se badi ho sakti hai.

> **Note:** Maximum ko jod ki tarah alag nahi kar sakte, isliye raaste ke dono hisson ko maximum ke kram me dekhna padta hai.

## Hal tak pahuncho

### Example 1: halke motiyon ka star

Wazan 2 ka beech wala moti lo, teen leaves wazan 2 ke. Leaves ka har joda jod 6 aur bhaari 2 wala raasta hai, to balanced. Beech se leaf wale raaste ka jod 4 hai, jo theek 2 ka dugna hai. Jawab 3.

**Kyun ye example?** Isse strict niyam bhi dikhta hai aur ye bhi ki teen moti wale raaste hi pass ho sakte hain.

### Brute force

Har moti se chalo. 70000 motiyon par ye karib 2.4 billion raaste hain.

### Optimal

Ek centroid chuno aur usse guzarne wale raaste gino. Tukde ke har moti ke liye centroid tak ke raaste (centroid samet) ka sabse bada wazan `m` aur jod `s` rakho. Do raaste jodne par jod `s1 + s2 - w_c` aur maximum bada wala `m` hota hai. `m` se sort karo, to jis raaste ko dekh rahe ho uska `m` har pehle wale ke saath maximum hai. Tab pehle wale ka jod kam se kam `2m + w_c - s + 1` chahiye, jo Fenwick tree ginta hai. Ek hi branch ke jode asli raaste nahi, isliye har branch par yahi ginti alag chalao aur ghatao. Centroid hatao aur dohrao. Tukde aadhe hote jaate hain, to `O(n log^2 n)`.

## Code likho

Input padho, `balancedPaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:necklace-without-overpowering-run]]

Time complexity O(n log^2 n) hai aur extra space O(n) hai.

Aam galti: ghatana bhool jaana, ya centroid ka wazan do baar jodna.

**Condition me maximum ho to usse sort karo, wo constant ban jaata hai.**
