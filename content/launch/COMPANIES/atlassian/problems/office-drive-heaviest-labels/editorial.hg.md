## Samasya

**Total size aur `k` sabse bhaari labels batao, jahan file apne label ke har prefix me gini jaati hai.**

```text
Input                   Output
4 4                     110
50 photos/trip/goa      photos 70
30 docs/tax             photos/trip 50
20 photos/home          photos/trip/goa 50
10 docs                 docs 40
```

`photos` me 50 + 20 = 70. `photos/trip` aur `photos/trip/goa` dono me ek file se 50 hai, to chhota naam pehle. `docs` me 30 + 10 = 40. Total me har file ek baar: 110.

## Samasya samjho

- Label `a/b/c` asal me teen labels hai: `a`, `a/b` aur `a/b/c`.
- Ek hi part ka naam do jagah ho, jaise `x/b` aur `y/b`, to ye do alag labels hain.
- Total, labels ke sizes ka jod nahi hai.

> **Note:** Group ki key poora prefix hai, sirf aakhri part nahi.

## Hal tak pahuncho

### Example 1: do folders me ek hi naam

`work/old` me size 8 aur `home/old` me size 5 ki file. Labels hain `work` 8, `work/old` 8, `home` 5 aur `home/old` 5. 13 wala koi `old` label nahi. Total 13 hai.

**Kyun ye example?** Isse dikhta hai ki akela part key nahi ban sakta.

### Brute force

Alag prefixes ki list banao, aur har ek ke liye saari files dekho. 90000 tak prefixes aur 30000 files par ye 10^9 se zyada checks hain, bahut slow.

### Optimal

Files par ek baar chalo. Label ko har `/` par aur ant me kaato, aur hash map me har prefix me size aur ek file jodo. Ek file par zyada se zyada 3 updates. Har prefix ke liye list ko shuru se dhoondna kaafi nahi: bahut labels par arbon comparisons lagte hain. Ant me labels ko bade size se chhote, phir files ki ginti, phir naam se sort karo, aur pehle `k` print karo.

## Code likho

Input padho, `heaviestLabels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:office-drive-heaviest-labels-run]]

Time complexity O(n + L log L) hai, jahan L alag prefixes ki ginti hai, aur extra space O(L) hai.

Aam galti: sirf poore label se group karna, ya har part ke naam se alag.

**Nested label bas kuch keys hai: har prefix ki ek.**
