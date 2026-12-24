## Samasya

**Digit string ko 1 se 26 tak ke colour codes me kaatne ke tareeke gino.**

```text
Input   Output
22610   3
```

22610 me 1 aur 0 ko 10 ban kar saath rehna hi hai. 226 ko 3 tareekon se padh sakte hain, to 3 readings hain.

## Samasya samjho

- Code 1 se 26 tak ka number hai.
- Code 0 se shuru nahi ho sakta, to `06` code 6 nahi hai.
- Koi 0 apne pichhle digit se na jud paaye to jawab 0 hai.

> **Note:** Prefix par table chalti hai, kyunki reading aage badhate waqt sirf aakhri code maayne rakhta hai.

## Hal tak pahuncho

### Example 1: parchi 1201

Prefix 1 ka 1 tareeka hai. Prefix 12 ke 2 tareeke hain. Prefix 120 ko 20 par khatam hona padega, to usme prefix 1 wala 1 tareeka hai. Prefix 1201 akele 1 par khatam hota hai, to uska bhi 1 tareeka hai.

**Kyun ye example?** Ek zero bahut si readings hata deta hai, aur table ise khud sambhal leti hai.

### Brute force

Aage se ek ya do digit kaato aur phir try karo. Ones ki string me cuts ki ginti bahut badi hoti hai, unpar chalna mumkin nahi.

### Optimal

`ways[i]` pehle i digits ki readings hain. Digit i 0 nahi hai to wo akela code ho sakta hai, to `ways[i-1]` jodo. Aakhri do digit 10 se 26 banate hain to wo ek code ho sakte hain, to `ways[i-2]` jodo. Khaali prefix ka 1 tareeka hai.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saree-colour-code-readings-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: 05 ko do digit ka code maan lena.

**Aakhri tukda dekho, aur jodne se pehle jaancho ki wo allowed hai.**
