## Samasya

**Har tape se zyada se zyada ek tukda, tape order me jodkar, kitni alag strings banti hain wo gino.**

```text
Input   Output
2       11
ab
bc
```

Tapes `ab` aur `bc` me single tukde `a`, `b`, `c`, `ab` aur `bc` hain. Jodne se `ac`, `bb`, `abb`, `abc`, `bbc` aur `abbc` judte hain. `b` aur `c` jodne se phir `bc` banta hai, to total 11.

## Samasya samjho

- Tukda lagataar letters hai, aur tapes order me use hoti hain.
- Barabar strings ek hi jingle hain.
- Khaali string nahi ginti.

> **Note:** Ek string kai tareekon se kat sakti hai, isliye tareeke ginna galat hai.

## Hal tak pahuncho

### Example 1: do chhoti tapes

Tapes `aa` aur `a` lo. Pehli tape se `a` aur `aa`, doosri se `a` milta hai. Jodne par `aa` aur `aaa`. To jingles `a`, `aa` aur `aaa` hain: 3.

**Kyun ye example?** Wahi string `aa` do tareekon se banti hai.

### Brute force

Saare jingles ka set rakho aur tape dar tape badhao. Jingles product ki tarah badhte hain, to kuch tapes ke baad set phat jaata hai.

### Optimal

Agar string kisi bhi tarah kat sakti hai to greedy bhi kat sakti hai: har tape apne paas ka sabse lamba prefix leti hai. To har jingle ki theek ek greedy reading hai, aur hum wahi ginte hain. Reading automata me ek walk hai. Tape `i` ke state se jis letter ka transition hai use follow karo. Jiska nahi hai, wo us letter wali pehli baad wali tape ke root par jump karta hai. `ways` ek state se banne wali endings ki ginti hai, abhi rukna bhi shamil. Tapes aakhri se pehli tak process karo aur `jump[c]` rakho, yaani `c` wali sabse paas ki baad wali tape se `c` padhne ke baad ki value, aur unka sum bhi. Tab ek state par sirf uske apne transitions ka kharcha hai. Aakhir me `jump` ka sum jawab hai.

## Code likho

Input padho, `countJingles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stitched-jingles-from-station-run]]

Time complexity O(26 · N), N is the total length hai aur extra space O(26 · N) hai.

Aam galti: current tape me letter hote hue bhi baad wali tape par jump karna. Isse same string dobara ginti hai.

**Alag strings ginne ke liye har string ko theek ek path do aur paths gino.**
