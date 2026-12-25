## Samasya

**Upar-baayein se neeche-daayein crossing tak ke wo raaste gino jo pandal se guzarte hain.**

```text
Input     Output
2 3 1 1   6
```

`(0, 0)` se `(1, 1)` tak 2 raaste hain. `(1, 1)` se `(2, 3)` tak 3 raaste hain. Har pehla hissa har doosre hisse se judta hai, to 6 raaste.

## Samasya samjho

- Ek move me ek block neeche ya ek block daayein jaate hain.
- Har raaste ko `(p, q)` par jaana hi hai.
- Jawab modulo `1000000007` print hota hai.

> **Note:** Pandal ke bina, kisi crossing tak ke raaste upar wali crossing aur baayein wali crossing ke raaston ka sum hain. Yahi sum rule hai.

## Hal tak pahuncho

### Example 1: ek chhoti grid

Aisi grid lo jisme 2 blocks neeche aur 2 daayein hain, aur pandal `(2, 1)` par hai. Pandal tak 3 raaste hain: DDR, DRD aur RDD. Wahan se sirf ek step daayein bachta hai. To jawab 3 raaste hai.

**Kyun ye example?** Pandal neeche wale kinare par hai, to dikhta hai ki jo raaste upar se jaakar daayein kinare se utarte hain wo cut jaate hain.

### Brute force

Har raasta chalo aur check karo. 1000 guna 1000 grid me raaston ki ginti karib 600 digits ki hai, to ye kabhi khatam nahi hoga.

### Optimal

Kisi crossing me aakhri step upar se ya baayein se aata hai, aur ye do groups overlap nahi karte. Isliye `ways = above + left`. Raasta sirf neeche ya daayein jaata hai, to pandal se pehle rows `<= p` aur columns `<= q` me rehta hai, aur baad me rows `>= p` aur columns `>= q` me. Baaki sab jagah 0 rakho. Tab har gina hua raasta `(p, q)` se hi jaata hai. Grid ki ek row jitni memory kaafi hai.

## Code likho

Input padho, `routes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-procession-routes-throug-run]]

Time complexity O(h · w) hai aur extra space O(w) hai.

Aam galti: remainder sirf ant me lena, ya saare raaste ginkar pandal bhool jaana.

**Ek zaroori point grid ko do alag rectangles me kaat deta hai.**
