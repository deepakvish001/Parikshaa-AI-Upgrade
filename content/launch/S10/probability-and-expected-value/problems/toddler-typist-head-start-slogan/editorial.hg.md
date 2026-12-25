## Samasya

**Har typed prefix ke baad batao ki slogan banne tak expected kitne random hits lagenge.**

```text
Input   Output
2       10 8 6 0 0
1 1
aba
abab
```

`aba` aur barabar keys par word ka hissa 8 aur uske overlap `a` ka 2 hai. Head start matched prefix ka sum ghata deta hai.

## Samasya samjho

- Keys ke weights hain, isliye letters barabar likely nahi.
- Text ke end par slogan ka sabse lamba prefix hi matter karta hai.
- Slogan ban jaane ke baad jawab 0 hi rehta hai.

> **Note:** Overlap matter karta hai: khud se overlap karne wala slogan banne me zyada time leta hai.

## Hal tak pahuncho

### Example 1: do keys, do ek jaise letters ka slogan

Slogan `bb`, barabar keys. S(1) = 2 aur S(2) = S(1) + 4 = 6. To shuru se 6 hits, aur ek `b` ke baad sirf 6 - 2 = 4.

**Kyun ye example?** Isse dikhta hai ki `bb` ko 6 hits chahiye, 1/P = 4 se zyada, kyunki miss do baar mehnga padta hai.

### Brute force

Har matched length ka ek unknown lekar linear equations banti hain. Solve karna slogan me cubic hai, 100000 par namumkin.

### Optimal

Ek fair bank socho. Har hit se pehle ek naya player slogan ke pehle letter par 1 lagata hai aur jeeta hua sab agle letter par. Jab slogan banta hai, zinda players slogan ke borders se shuru hue the, aur har ek ke paas 1/P(prefix) hai. Game fair hai, to expected hits us expected payout ke barabar hain. Matched prefix se shuru karne par wahi players pehle se paisa liye baithe hain, jo ghata do. Isliye S(j) = S(fail j) + 1/P(prefix j), aur jawab S(m) - S(state). State KMP se chalti hai.

## Code likho

Input padho, `moreKeys` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toddler-typist-head-start-slog-run]]

Time complexity O(len(w) + len(t)) hai aur extra space O(len(w)) hai.

Aam galti: sirf slogan ka 1/P lena, ya head start ke liye sirf ek term ghatana.

**Word ka waiting time uske borders par sum hai, aur head start matched prefix ka wahi sum.**
