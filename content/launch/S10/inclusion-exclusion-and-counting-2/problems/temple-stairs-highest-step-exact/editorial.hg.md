## Samasya

**Step a se step b tak n minute ki wo walks gino jinka sabse ooncha step theek h ho.**

```text
Input     Output
6 1 1 3   5
```

0..3 me rehne wali 13 walks hain aur 0..2 wali 8. Antar 5 hi jawab hai.

## Samasya samjho

- Zameen neeche ki deewar hai aur h upar ki.
- "Sabse ooncha theek h" = "zyada se zyada h" minus "zyada se zyada h - 1".
- Walk ke liye n + b - a even hona chahiye.

> **Note:** Limits par minute aur step ki table me 10^12 cells hote hain, isliye formula chahiye.

## Hal tak pahuncho

### Example 1: zameen se zameen tak, neechi chhat ke saath

4 minute me 0 se 0 tak. Chhat 1 ho to ek walk: upar, neeche, upar, neeche. Chhat 2 ho to do: upar, upar, neeche, neeche bhi. To theek 2 wali 2 - 1 = 1 walk.

**Kyun ye example?** Isse ghatana ek aise case par dikhta hai jo bana kar dekh sako.

### Brute force

Har minute har step par walks ki ginti rakho. Ye O(n · h) hai, lagbhag 10^12.

### Optimal

Bina deewar ke net change d wali walks C(n, (n + d) / 2) hain. -1 ko chhune wali walk wahan reflect hokar mirror end tak ki walk banti hai. H + 1 par bhi yahi. Dono deewarein baar baar lagao to images har 2(H + 2) par dohraati hain. Upar wale moves ki ginti j me ye H + 2 ka step hai: j = (n + b - a) / 2 mod (H + 2) wale saare C(n, j) jodo aur j = (n + a + b + 2) / 2 wale ghatao. Binomials ki ek row O(n) me banti hai, aur har sum me n / (H + 2) terms. Ye h aur h - 1 ke liye karo, aur a ya b se neeche ki limit ko 0 maano.

## Code likho

Input padho, `countClimbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:temple-stairs-highest-step-exa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har deewar me sirf ek baar reflect karna.

**Do deewaron ka matlab hai dohraati mirror images.**
