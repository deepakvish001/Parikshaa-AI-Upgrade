## Samasya

**Log ko run dar run chhote roop me likho.**

```text
Input        Output
AaaabbCCCd   4Abb3Cd
```

Runs hain `Aaaa`, `bb`, `CCC` aur `d`. Ye `4A`, `bb`, `3C` aur `d` bante hain.

## Samasya samjho

- Ek letter ke small aur capital roop ek hi run me aate hain.
- Run me kahin bhi ek capital ho to uska poora output capital hota hai.
- Group me zyada se zyada 9, aur 1 ya 2 wale group par koi number nahi.

> **Note:** Case poore run ki property hai, isliye wo run khatam hone par hi pata chalta hai.

## Hal tak pahuncho

### Example 1: ek lamba run jisme warning der se aati hai

`dddddddddddD` lo. Ye 12 letters ka ek run hai aur aakhri letter capital hai, to sab capital me likha jaayega. Ise 9 aur 3 me kaato. Pehla group `9D` aur doosra `3D`, to jawab `9D3D` hai.

**Kyun ye example?** Akela capital doosre group me hai, phir bhi wo pehle group ko bhi badalta hai.

### Brute force

Case ignore karne wala pattern log ko runs me kaat sakta hai, phir har run group dar group likha jaata hai. Ye bhi kaafi fast hai; saari savdhani niyamon me hai.

### Optimal

`start` ko run ke pehle letter par rakho. Jab tak case dekhe bina letter same hai, `end` badhao, aur capital dikhe to flag lagao. Run rukne par flag se case chuno. Length `end - start` hai. Usme se ek baar me 9 tak lo aur ya to number ke saath letter likho, ya letter ek ya do baar. Phir `end` se aage badho. Har position ek baar dekhi jaati hai, to kaam linear hai.

## Code likho

Input padho, `shortLog` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:status-log-short-form-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: run ke pehle letter se case tay karna, ya chhote aakhri group par number likhna.

**Run ke baare me kuch likhne se pehle use poora padh lo.**
