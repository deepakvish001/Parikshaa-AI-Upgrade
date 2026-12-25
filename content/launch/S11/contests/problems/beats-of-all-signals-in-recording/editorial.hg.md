## Samasya

**Saare alag substrings par unki starting places ke beech ki distances ka gcd jodo.**

```text
Input   Output
abab    6
```

`abab` me repeat hone wale teen signals (a, b, ab) ke starts 2 door hain, to sum 6.

## Samasya samjho

- Ek hi baar aane wale signal ki beat 0 hai.
- Start places aur end places ke gaps same hote hain.
- Overlap karne wali copies bhi gini jaati hain.

> **Note:** Beat gaps ka gcd hai, sabse chhota gap nahi: starts 1, 7, 11 se 2 milta hai.

## Hal tak pahuncho

### Example 1: barabar doori par na hone wale starts

`aabaaab` me letter b places 3 aur 7 par khatam hota hai, to uski beat 4 hai. Signal aa 1, 4 aur 5 se shuru hota hai: gaps 3 aur 1, to beat 1.

**Kyun ye example?** Isse dikhta hai ki ek chhota gap poora gcd neeche kheench sakta hai.

### Brute force

Har length ke liye har substring ke starts jama karo. Kaam length ke cube ki tarah badhta hai, 100000 par namumkin.

### Optimal

Suffix automaton me ek state ke saare substrings ke end places same hain, to beat bhi same. States ko lambe se chhote tak lo aur link me merge karo: ek end place aur gcd kaafi hain, kyunki union ka `gcd` dono gcds aur dono ke ek ek element ke difference ka gcd hai. Har state ke liye `beat × (len - len(link))` jodo.

## Code likho

Input padho, `totalBeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:beats-of-all-signals-in-record-run]]

Time complexity O(n · 26 + n log n) hai aur extra space O(n · 26) hai.

Aam galti: har child se sirf ek element jodna aur child ka apna gcd bhool jaana.

**Jo summary merge ho sakti hai, wo link tree me upar bheji ja sakti hai.**
