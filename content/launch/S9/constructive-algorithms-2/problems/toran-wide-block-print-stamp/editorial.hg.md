## Samasya

**k chaude thappe ke zyada se zyada n presses print karo jo string s banayein, ya -1.**

```text
Input   Output
5 2     4
rrggg   4 g
        3 g
        2 g
        1 r
```

Pehle do letters ke baad wale khane right se left press hote hain, aur khane 1 aur 2 sabse aakhir me, taaki wo laal hi rahein.

## Samasya samjho

- Ek press theek `k` padosi khano ko ek letter se rangta hai.
- Baad ke press pehle walon ko dhak dete hain, to har khane par sirf aakhri press ginta hai.
- Zyada se zyada `n` presses ki koi bhi list theek hai.

> **Note:** Aakhri press kabhi dhakta nahi, isliye s me k ek jaise letters lagataar hone hi chahiye.

## Hal tak pahuncho

### Example 1: beech me run

`abccd` aur `k = 2` lo. Run `cc` khane 3 aur 4 par hai. Khane 1 se `a` press karo (1 aur 2 rangte hain), phir khane 2 se `b` (2 aur 3). Run ke baad khane 4 aur 5 par `d` lagao. Aakhir me khane 3 aur 4 par `c`. Banner `abccd` ban gaya.

**Kyun ye example?** Run ke dono taraf ki apni disha hai, aur run sabse aakhir me aati hai.

### Brute force

Ulta socho aur aisa koi bhi block hatao jiske bache khane ek rang ke hon. Sahi hai, par har baar saari jagah scan karne me lagbhag n^2 · k steps lagte hain.

### Optimal

k ek jaise letters ki run zaroori hai. Aur wahi kaafi bhi hai. Run se pehle ke har khane i ke liye, left se right, i par s[i] se press karo: agla press right wala hissa theek karta hai. Run ke baad ke har khane ke liye, right se left, wahan khatam hone wala block press karo. Aakhir me run ko press karo. Kul n − k + 1 presses.

## Code likho

Input padho, `pressPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toran-wide-block-print-stamp-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye maangna ki har ek jaise letters ka group kam se kam k lamba ho. Baad ke press kisi rang ko sirf ek khane ka chhod sakte hain.

**Jab naya rang purane ko dhakta ho, to plan aakhri chaal se pehli ki taraf banao.**
