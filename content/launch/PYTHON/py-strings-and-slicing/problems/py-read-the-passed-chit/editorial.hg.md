## Samasya

**Chit ke beech ke hisse ko right se left, har baar k characters kood kar kaise padhoge?**

```text
Input     Output
*abcde*   eca
2
```

`*abcde*` ka beech ka hissa `abcde` hai. `k = 2` ke saath aakhri letter `e` lete hain, do jagah kood kar `c`, aur do aur kood kar `a`.

## Samasya samjho

- Pehla aur aakhri character message ka hissa kabhi nahi hota.
- Ginti hamesha beech ke sabse right wale character se shuru hoti hai, na sajawat se na left end se.

> **Note:** jab beech ki length k se fit nahi hoti, to left se shuru karne par alag letters aate hain.

## Hal tak pahuncho

### Example 1: aath beech ke letters wali chit

`#abcdefgh#` lo aur `k = 3`. Beech ka hissa `abcdefgh` hai. `h` se shuru karo. Teen jagah left kood kar `e`, phir teen aur kood kar `b`. Aur koodenge to beech se bahar nikal jayenge, isliye ruk jao. Message `heb` hai. Left se shuru karte to `a`, `d`, `g` milte, jo galat hai.

**Kyun ye example?** ye dikhata hai ki kis end se shuru karte ho, isse fark padta hai.

### Brute force

Ek index second last position par rakho. Jab tak wo kam se kam 1 hai, wo character jodo aur k ghatao. Itne size ke liye theek hai, par loop aur limits dhyaan se likhne padte hain.

### Optimal

Slice `s[start:stop:step]` ye ek line mein kar deti hai. Position `-2` second last character hai. Negative step left chalta hai. Stop value `0` shamil nahi hoti, isliye pehli sajawat bahar rehti hai. Sirf do characters hon to slice khaali hoti hai, jo chahiye tha. Time chit ki length ke saath badhta hai.

## Code likho

Input padho, `read_chit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `s[::-k][1:-1]` likhna, jo sajawat se hi ginti shuru kar deta hai.

**Slice mein kahan se, kahan tak aur kaise step, isi order mein socho.**
