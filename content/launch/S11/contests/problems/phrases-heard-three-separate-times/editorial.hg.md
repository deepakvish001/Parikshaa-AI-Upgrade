## Samasya

**Alag phrases gino jinki teen copies koi letter share nahi karti.**

```text
Input      Output
abababab   4
```

`abababab` me `ab` 0, 2, 4 aur 6 se shuru hota hai, to teen alag copies aasaan hain. `aba` sirf 0, 2 aur 4 se shuru hota hai, aur ye overlap karte hain.

## Samasya samjho

- Phrase ek hi baar gina jaata hai, chahe kitni baar aaye.
- Copies chhoo sakti hain par letter share nahi kar sakti.
- Length `k` ki teen copies ke starts me kam se kam `k` ka fark chahiye.

> **Note:** Position ke hisaab se substrings ek billion se zyada ho sakte hain, to unhe groups me sambhalna padta hai.

## Hal tak pahuncho

### Example 1: ek letter baar baar

`aaaaaaa` lo, saat letters. Length 2 ka phrase 0, 2 aur 4 se shuru ho sakta hai. Length 3 ke liye 9 letters chahiye. To jawab 2 hai.

**Kyun ye example?** Isse dikhta hai ki occurrences aur alag copies ki ginti me bada fark hai.

### Brute force

Har substring set me daalo aur uski alag copies gino. 50000 letters me ek billion se zyada substrings hain.

### Optimal

Suffixes sort karo aur padosiyon ka LCP nikaalo. Har LCP interval start positions ka ek set hai jo ek range ki lengths wale saare phrases share karte hain. Copies ke liye greedy sahi hai: pehla start, phir kam se kam `k` baad wala pehla start, phir teesra dekho. Chhoti length hamesha aasaan hai, to range me sabse lambi sahi `k` binary search karo. Sorted position lists gehre intervals se upar banao, chhoti list ko badi me daalte hue.

## Code likho

Input padho, `countPhrases` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:phrases-heard-three-separate-t-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: sirf ye dekhna ki aakhri start pehle se `2k` baad hai; beech wali copy ho bhi sakti hai ya nahi.

**LCP intervals se substrings ke groups banao, phir har group se ek monotone sawaal poochho.**
