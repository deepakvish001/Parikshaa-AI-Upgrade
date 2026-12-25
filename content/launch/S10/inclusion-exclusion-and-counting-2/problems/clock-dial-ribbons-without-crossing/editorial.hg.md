## Samasya

**Baaki ribbon bina crossing ke poore karne ke tareeke gino.**

```text
Input   Output
12 2    2
1 6
11 8
```

Do bandhe ribbon teen regions banate hain jinme 4, 2 aur 2 khaali khoontiyan hain. Tareeke 2, 1 aur 1, product 2.

## Samasya samjho

- Naya ribbon bandhe ribbon ko kaat nahi sakta, to wo ek hi region me rehta hai.
- Regions ek doosre par asar nahi daalte.
- Do bandhe ribbon kaat-te hon to jawab 0.

> **Note:** Koi bandha ribbon na ho to 2h khoontiyon ka jawab Catalan number C(2h, h) / (h + 1) hai.

## Hal tak pahuncho

### Example 1: ek ribbon ke dono taraf

8 khoontiyan lo aur 1 se 4 tak ribbon. Khoontiyan 2, 3 ek region hain, 1 tareeka. 5 se 8 doosra region, 2 tareeke. Jawab 2.

**Kyun ye example?** Isse dikhta hai ki do regions ke beech ribbon allowed nahi, isliye ginti guna hoti hai.

### Brute force

Har matching banao aur crossing check karo. Matchings itni tezi se badhti hain ki kuch darjan khoontiyon ke baad ye namumkin hai.

### Optimal

Khoontiyan 1 se n tak padho. Khule bandhe ribbons ka stack rakho, aur saath me har ek ke seedhe andar ki khaali khoontiyon ki ginti. Ribbon band ho to wo stack ke top par hona chahiye, warna do ribbon kaat rahe hain. Band hue region me f khaali khoontiyan hain: f odd ho to 0, warna Catalan(f / 2) se guna karo. Sab ribbons ke bahar wali khoontiyan aakhri region hain. Factorials ek baar nikaalo. Sab linear hai.

## Code likho

Input padho, `countTyings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-dial-ribbons-without-cro-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saari khaali khoontiyon ka ek hi Catalan number lena.

**Fixed chords ek mushkil ginti ko aasaan gintiyon ka product bana deti hain.**
