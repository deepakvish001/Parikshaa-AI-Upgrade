## Samasya

**Din 1 se d me wo din dhundho jis din sabse zyada athletes aate hain.**

```text
Input       Output
5 8         6 4
2 3 2 6 5
```

Gap 2, 2, 3 aur 6 sab din 6 ko divide karte hain, to tab chaar athletes aate hain. Din 2 aur 4 par sirf gap 2 wale do hote hain.

## Samasya samjho

- Athlete `i` kisi din theek tabhi aata hai jab `p[i]` us din ko divide kare.
- `d` se bada gap kabhi matter nahi karta.
- Agar har din khaali hai to jawab `1 0` hai.

> **Note:** Athletes 10^5 tak hain, par kaam ke alag gap zyada se zyada d hi hain.

## Hal tak pahuncho

### Example 1: teen gap, ek repeat

Gap 2, 4, 4 aur d = 8 lo. Gap 2 din 2, 4, 6 aur 8 me 1 jodta hai. Gap 4 din 4 aur 8 me 2 jodta hai. To din 4 par 3 athletes hain, aur din 8 par bhi 3. Pehla din, 4, jawab hai.

**Kyun ye example?** Isme repeat hone wala gap bhi hai aur aakhir me tie bhi.

### Brute force

Har din ke liye har athlete se poochho. Ye `n · d` = 5·10^10 checks hain, bahut slow.

### Optimal

Sawaal ulta karo: har gap apne multiples par jaaye. Pehle `same[g]` rakho, yaani gap `g` wale athletes ki ginti. Phir har `g` ke liye jahan `same[g] > 0` hai, din g, 2g, 3g aur aage me `same[g]` jodo. Ek gap `d / g` din chalta hai, aur saare `g` par `d / g` ka jod karib `d · ln d` hai. Aakhir me din scan karo aur pehla sabse bada rakho.

## Code likho

Input padho, `busiestDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:busiest-day-at-the-district-gr-run]]

Time complexity O(n + d log d) hai aur extra space O(d) hai.

Aam galti: har athlete ke liye alag walk karna. Jab saare gap 1 hon to ye brute jitna hi slow hai.

**Multiples par chalne se pehle same values ko jod lo.**
