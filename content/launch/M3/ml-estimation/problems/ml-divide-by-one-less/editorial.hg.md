## Samasya

**Nikalo ki divisor n - c wala spread rule saare tareekon par average mein kya deta hai, aur wo sach se kitna door hai.**

```text
Input      Output
2          12.50000000 -12.50000000
2 2 0      25.00000000 0.00000000
0.0 10.0
2 2 1
0.0 10.0
```

Chaar mein se do tareeke wahi parchi do baar nikalte hain aur unhe koi spread nahi dikhta. Isse 2 se divide karne par average 12.5 tak gir jaata hai.

## Samasya samjho

- Box poori population hai, isliye uska apna spread `N` se divide hota hai.
- Parchi har baar wapas jaati hai, isliye draws ek doosre par depend nahi karte.
- Doosra number positive ho to rule zyada andaza lagata hai.

> **Note:** Doosre number ko rule ka bias kehte hain.

## Hal tak pahuncho

### Example 1: parchiyan 0 aur 2

Yahan true spread 1 hai. n = 2 par squared doori ke sums 0, 2, 2, 0 hain, average 1. Ye (2 - 1) · 1 hai, 2 · 1 nahi.

**Kyun ye example?** Ye itna chhota hai ki sab likh sakte hain, aur gayab 1 isme bhi dikh jaata hai.

### Brute force

Saare N^n tareekon par jao. 10 parchiyan aur 10 draws par ye das billion tareeke hain.

### Optimal

True mean se n squared dooriyon ka average n times true spread hai. Nikala hua mean nikali hui values ke zyada paas baithta hai, aur isse mean ke variance ka n guna ghat jaata hai, jo theek ek true spread hai. Isliye n - 1 bachte hain, aur andaze ka average sach ka (n - 1) / (n - c) guna hai. Farq sach ka (c - 1) / (n - c) guna hai.

## Code likho

Input padho, `average_guess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N) hai aur extra space O(N) hai.

Aam galti: Ye sochna ki n - 1 har variance mein lagta hai. Box poora hai, isliye uska spread N leta hai.

**Apne hi mean se naapne ki keemat theek ek draw jitna spread hai.**
