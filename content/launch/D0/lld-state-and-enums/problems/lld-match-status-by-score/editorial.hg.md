## Samasya

**Match ka status sirf waise badle jaise uska score allow kare.**

```text
Input                    Output
8                        yes
knockout m1 pune delhi   yes
move m1 PLAYING          FINISHED ABANDONED
goal m1 pune             no
allowed m1               yes
move m1 EXTRA_TIME       FINISHED 1-0 0-0 pune
move m1 FINISHED         -
show m1
allowed m1
```

pune 1-0 se aage hai, isliye EXTRA_TIME mana hai aur FINISHED allowed hai. Winner pune hai, aur khatam hue match mein koi move nahi bachta.

## Samasya samjho

- Sirf status kaafi nahi: `PLAYING` se raasta goals par aur `knockout` par depend karta hai.
- Shootout ki apni ginti hai. Uske shuru hone ke baad score hamesha barabar rehta hai.
- Goal wapas liya ja sakta hai, isliye jo abhi allowed tha wo ab shayad na ho.

> **Note:** Shart wale move ko guarded move kehte hain.

## Hal tak pahuncho

### Example 1: ek semi-final

Knockout mein 1-1: sirf extra time. Wahan delhi goal karti hai, to FINISHED khula hai. Goal wapas ho jaata hai, aur ab sirf SHOOTOUT khula hai. pune wahan ek goal karti hai: khatam, score 1-1, shootout 1-0, winner pune.

**Kyun ye example?** Ek hi status do alag darwaze kholta hai, aur wapas liya goal badal deta hai ki kaun sa.

### Brute force

`finish`, `startExtra` aur `startShootout` apne apne checks ke saath likho, aur saare checks `allowed` mein dohrao. Phir scoreboard aisa move dikhata hai jise match mana karta hai.

### Optimal

`allowed()` status aur ginti dekhkar list har baar nayi banata hai. `moveTo` ka apna koi niyam nahi, wo sirf us list mein dekhta hai. Ek private method `goal` aur `cancelGoal` dono ke liye abhi ke status ki ginti chunta hai. Naya niyam phir ek hi jagah likha jaata hai.

```text
  Match ---------------------------> «enum» Status
  - home, away, knockout        1
  - goals, shootout goals
  + allowed(), moveTo(status)   + goal(team), cancelGoal(team)
  + score(), shootout()         + winner()

  SCHEDULED --> PLAYING --[knockout, level]--> EXTRA_TIME
                  |                             |      |
        [league or not level]          [not level]  [level]
                  v                             v      v
               FINISHED <--------------------- . <-- SHOOTOUT
                                                 [not level]
```

## Code likho

Ek `Match` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) hai.

Aam galti: "Barabar" jaisa flag rakhna aur goal hone par use set karna. Wapas liya goal bhool jaata hai, aur match bina winner ke khatam ho jaata hai.

**Jo state se nikaala ja sakta hai use poocho, store mat karo.**
