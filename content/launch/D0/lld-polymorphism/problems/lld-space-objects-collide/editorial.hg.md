## Samasya

**Do objects ki kism ko milkar niyam chunne do, bina ek bhi baar class pooche.**

```text
Input          Output
7              hit 0 14
rock r1 6      boom 4 0
ship asha 20   gone
mine m1 5      4
meet r1 asha
meet asha m1
meet m1 asha
life asha
```

Rock ship ke 6 leta hai, phir mine 10 leti hai, isliye 4 bachta hai. Bina life wali mine phir nahi takraati.

## Samasya samjho

- Aam call sirf ek object ki class dekhti hai, dot se pehle wale ki.
- `Rock.meet` mein is object ki kism pata hai, doosre ki nahi.
- Teen kismon ke liye nau calls hain, par niyam sirf chhah, kyunki kram se fark nahi padta.

> **Note:** Alag argument types ke liye ek hi naam ke methods kaam nahi aate. Compiler unme se variable ke type se chunta hai, aur yahan wo hamesha `SpaceObject` hai.

## Hal tak pahuncho

### Example 1: mine se ship ke baare mein poocha gaya

`mine.meet(ship)` `Mine` mein chalta hai aur `ship.meetMine(mine)` call karta hai. Wo `Ship` mein chalta hai, aur ab dono kism pata hain. Shield 9 aur power 2 ho to ship ke paas 5 bachta hai, aur shabd `boom` hai.

**Kyun ye example?** Do kadam gin sakte ho: har anjaan kism ke liye ek call.

### Brute force

Ek function likho jo pehle `a` ki class dekhe aur phir `b` ki. Teen kismon se ek hi jagah nau branches banti hain, aur bahar se aaya cloud sabse nikal jaata hai.

### Optimal

`meet` har class mein ek line hai: khud ko doosre ke haath do, us method se jiske naam mein tumhari kism hai. Har niyam ek baar likha hai, do mein se ek class mein; doosri class call lauta deti hai, jaise `Mine.meetShip`. Life aur `lose` teenon ke liye ek jaise hain, isliye ek chhoti base class unhe rakhti hai. Do rocks ke liye pehle dono life padho, phir badlo.

```text
                 «interface»
                 SpaceObject
        life, lose, meet(other)
        meetRock, meetShip, meetMine
        ^        ^       ^        ^
        |        |       |        |
      Rock     Ship    Mine     Cloud (the program's)

  rock.meet(x) --> x.meetRock(rock) --> the rule for rock and x
```

## Code likho

Input padho, `meet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a collision hai aur extra space O(1) hai.

Aam galti: Ship aur mine ka niyam dono classes mein likhna. Koi ek copy badal deta hai, aur phir fark padne lagta hai ki pehle kisse poocha gaya.

**Jab do kism milkar tay karein, to do calls karo.**
