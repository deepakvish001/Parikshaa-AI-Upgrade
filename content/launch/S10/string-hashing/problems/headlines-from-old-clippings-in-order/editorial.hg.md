## Samasya

**Ek page ki clippings se di gayi headlines ko dictionary order me sort karo.**

```text
Input         Output
11 3          2 3 1
sunrainnews
1 1 3
2 4 5 6 7
2 4 7 11 11
```

Sample 1 me `sun`, `rain` aur `rains` hain. `rain` `rains` se match karte hue khatam ho jaati hai, isliye wo pehle hai.

## Samasya samjho

- Headline page se bahut lambi ho sakti hai, kyunki clippings dohraayi ja sakti hain.
- Do headlines me cuts alag jagah pad sakte hain.
- Barabar texts number se order hote hain.

> **Note:** Saari clippings ka sum chhota hai. Kaam isi par nirbhar hona chahiye, text ki length par nahi.

## Hal tak pahuncho

### Example 1: alag cuts wala ek jaisa text

Page `newsnow` lo. Ek headline `(1, 3)` aur phir `(5, 7)` leti hai, doosri `(1, 2)` aur `(3, 3)`. Step by step tukde `ne`, `w` hain, phir sirf pehli headline me `now` bachta hai. To doosri headline pehli ki shuruaat hai aur usse pehle aati hai.

**Kyun ye example?** Milaane wale tukde us clipping se katte hain jo pehle khatam hoti hai.

### Brute force

Saare texts banao aur sort karo. Ek headline me 10^5 letters wali 5 · 10^4 clippings ho sakti hain, lagbhag 5 billion letters.

### Optimal

Har clipping list me ek pointer rakho. Agle tukde ki length dono me se chhote bache hisse jitni hai. Hashes ek step me batate hain ki dono tukde barabar hain ya nahi. Barabar hain to aage badho. Nahi to isi tukde ke andar common shuruaat binary search karo aur uske baad ka letter milaao. Ek comparison me zyada se zyada chhoti list ki clippings aur ek logarithm lagta hai, aur merge sort `O(h log h)` comparisons karta hai.

## Code likho

Input padho, `sortHeadlines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:headlines-from-old-clippings-i-run]]

Time complexity O(n + (C + h) · log h + h · log h · log n), C is the number of clippings hai aur extra space O(n + C) hai.

Aam galti: khatam hui headline ko doosri ke barabar maan lena. Chhoti headline pehle aati hai.

**Tukdon se bani lambi string ko bina banaye milaaya ja sakta hai.**
