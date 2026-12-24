## Samasya

**Batao keys dabane ke dauraan app kul kitne letters copy karti hai.**

```text
Input    Output
hi<!ok   7
```

Chheh keys ke baad draft ki length 1, 2, 1, 0, 1 aur 2 hai. Har save itne hi letters copy karta hai, to total 7 hai.

## Samasya samjho

- Save har key ke baad hota hai, chahe key kuch na badle.
- Khaali draft par `<` se length 0 hi rehti hai.
- `!` length ko turant 0 kar deta hai.

> **Note:** Sawaal kharche ka hai, text ka nahi. Draft me kaun se letters hain, ye jaanne ki zaroorat hi nahi.

## Hal tak pahuncho

### Example 1: ek word jisme ek correction hai

`c`, `a`, `b`, `<`, `t` dabao. Length 1, 2, 3, 2 aur 3 hoti hai. Total 11 hai, jabki aakhri word me sirf 3 letters hain.

**Kyun ye example?** Isse dikhta hai ki copy ka kharcha message se bahut tez badhta hai.

### Brute force

Draft rakho aur har key ke baad use sach me copy karo. Ek message me 100000 letters ho to ye karib 5 billion letter copies hain. Loop ke andar nayi string banane ka yahi chhupa kharcha hai.

### Optimal

`length` letters wale draft ki copy ka kharcha `length` hai. To length ke liye ek number rakho. Letter 1 jodta hai, `<` 1 ghatata hai agar length 0 se upar ho, aur `!` use 0 kar deta hai. Har key ke baad length total me jodo. Interview me do line me bolo: worst case me app O(n^2) kharch karti hai, aur use ginna O(n) me ho jaata hai.

## Code likho

Input padho, `copiedLetters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:draft-saver-copied-letters-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: total ko `int` me rakhna. Wo karib 5 billion tak ja sakta hai, jiske liye `long long` ya `long` chahiye.

**Har copy ki keemat uske size jitni hai, chahe wo code ki ek chhoti line me chhupi ho.**
