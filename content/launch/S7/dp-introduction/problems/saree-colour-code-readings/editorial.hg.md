## Samasya

**Digit string ko `lo` se `hi` ke beech wale codes me kaatne ke tareeke gino.**

```text
Input   Output
5 120   3
1156
```

Codes 5 se 120 hain, to akela 1 allowed nahi. Parchi 1156 ko 11 5 6, 11 56 ya 115 6 padh sakte hain, to 3 readings hain.

## Samasya samjho

- Code `lo` se `hi` tak ka number hai.
- Code 0 se shuru nahi ho sakta.
- `hi` 999 tak hai, to code me zyada se zyada teen digit hote hain.

> **Note:** Prefix par table chalti hai, kyunki reading aage badhate waqt sirf aakhri code maayne rakhta hai.

## Hal tak pahuncho

### Example 1: codes 1 se 20 aur parchi 1201

Prefix 1 ka 1 tareeka hai. Prefix 12 ke 2 tareeke hain. Prefix 120 ko 20 par khatam hona padega, to usme prefix 1 wala 1 tareeka hai. Prefix 1201 akele 1 par khatam hota hai, kyunki 201 bada hai aur 01 0 se shuru hai, to 1 tareeka hai.

**Kyun ye example?** Zero aur chhota bada-code dono readings hata dete hain, aur table ise khud sambhal leti hai.

### Brute force

Aage se ek, do ya teen digit kaato aur phir try karo. Ones ki string me cuts ki ginti bahut badi hoti hai, unpar chalna mumkin nahi.

### Optimal

`ways[i]` pehle i digits ki readings hain. Aakhri ek, do aur teen digit dekho. Wo tukda 0 se shuru na ho aur range me ho to usse pehle wale prefix ke tareeke jodo. Khaali prefix ka 1 tareeka hai. Har jagah sirf teen tukde jaanchne hote hain.

## Code likho

Input padho, `countReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saree-colour-code-readings-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf sabse bada code jaanchna aur sabse chhota bhool jaana.

**Aakhri tukda dekho, aur jodne se pehle jaancho ki wo allowed hai.**
