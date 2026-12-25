## Samasya

**Board `s` ko board `t` banane ke liye do khaane wali sabse kam slides batao.**

```text
Input      Output
1          4
10010100
01100100
```

1, 4, 6 wali gotiyon ko 2, 3, 6 par pahunchna hai. Parity se 1 jaati hai 3 par, 4 jaati hai 6 par, aur 6 ghoom kar 2 par. Ye 1 + 1 + 2 = 4 slides hain.

## Samasya samjho

- Board gol hai, aur gotiyan ek jaisi hain.
- Goti ko hilne ke liye bagal me do khaali khaane chahiye.
- Odd `n` ho to khaane `n` se khaane `1` par jaane wali goti ki parity badal jaati hai.

> **Note:** Har slide wapas ho sakti hai, isliye jis board se kuch nahi hil sakta us tak kisi doosre board se nahi pahuncha ja sakta.

## Hal tak pahuncho

### Example 1: odd ghera

n = 7 lo, ek goti khaane 1 par aur goal khaana 2. Aage ek kadam odd hai, to seedha nahi ho sakta. Ulti taraf se 6 kadam hain: 6 aur 4 se hote hue 2 tak 3 slides.

**Kyun ye example?** n aur 1 ke beech ki border par parity ka niyam badal jaata hai.

### Brute force

Saare boards level by level dhoondho. 2^n tak boards hain, 20 khaanon ke baad namumkin.

### Optimal

Gotiyan apna kram rakhti hain, to goti k, goal k + r par rukti hai, ek hi shift r ke saath, aur aakhri goal ke aage jaana matlab ek aur chakkar. Har doori even honi chahiye: gotiyon ka parity pattern teen chakkar ke goals me string search se dhoondho. Ab keemat. Khaane x ke baad wali border ko |D(x) + r| gotiyan paar karti hain, jahan D(x), x tak s ki gotiyan minus t ki gotiyan hai. x par jod r me convex hai aur D ke median ke minus par sabse chhota hai. To wahan se dono disha me sabse paas ka allowed shift aazmao. Dooriyon ke jod ka aadha kaafi hai: jise abhi jaana hai aisi koi goti hamesha khisak sakti hai, jab tak board shuru se phansa na ho.

## Code likho

Input padho, `fewestSlides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-board-two-step-pieces-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: phanse hue boards bhoolna, jahan saare gaps 1 ya 2 hain.

**Ghere me gotiyon ki nahi, borders ki keemat gino.**
