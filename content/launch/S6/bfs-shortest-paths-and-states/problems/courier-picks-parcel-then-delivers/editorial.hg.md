## Samasya

**Office se dukaan aur phir customer tak ka sabse chhota safar batao.**

```text
Input     Output
5 4 4 5   5
1 2
2 4
2 3
3 5
```

Dukaan junction 4 par hai. Office usse 2 road door hai aur customer 3 road door, to safar 5 minute ka hai.

## Samasya samjho

- Kram tay hai: office, dukaan, customer.
- Har road par 1 minute lagta hai, to minutes ka matlab roads ki ginti hai.
- Ek hi road par do baar chal sakte ho.

> **Note:** Dono hisse ek doosre ko rokte nahi, isliye har hisse ko alag se shortest bana sakte hain.

## Hal tak pahuncho

### Example 1: ek dead end wala chhota shehar

Roads 1-2 aur 1-3 lo, dukaan 3 par aur customer 2 par. Dukaan se junction 1 wahan se 1 minute door hai aur junction 2 wahan se 2 minute door. Safar 3 minute ka hai.

**Kyun ye example?** Rider ko office se hokar wapas aana padta hai, jisse dikhta hai ki road dobara chalna allowed hai.

### Brute force

Har road par doori tab tak sudhaaro jab tak kuch na badle. Isme junctions jitne rounds lag sakte hain, yaani karib 50000 rounds, har ek 60000 roads par.

### Optimal

Breadth-first search junctions ko doori ke kram me dekhti hai, isliye kisi junction par pehli baar pahunchna hi shortest raasta hai. Ise dukaan se shuru karo. Roads two-way hain, to dukaan se office ki doori office se dukaan ki doori ke barabar hai. Dono dooriyan jod do. Koi ek kabhi nahi mili to jawab -1 hai.

## Code likho

Input padho, `fewestMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:courier-picks-parcel-then-deli-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: bina check kiye dono dooriyan jodna. Na mili jagah ki doori -1 hoti hai, aur sum ek normal number jaisa dikhta hai.

**Beech wale stop se ek search safar ke dono hisson ka jawab de deti hai.**
