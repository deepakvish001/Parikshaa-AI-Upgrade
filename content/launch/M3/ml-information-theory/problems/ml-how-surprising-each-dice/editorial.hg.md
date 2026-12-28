## Samasya

**Har face ke counts se nikalo ki har face kitne bits ki khabar deta hai aur ek throw average mein kitni.**

```text
Input     Output
2         1.000000000 2.000000000 3.000000000 3.000000000
4         1.750000000
8 4 2 2   0.000000000 -1.000000000
2         0.000000000
5 0
```

Pehla face aadhe throws mein aaya, isliye uske paas 1 bit hai; aakhri do faces aathve hisse mein aaye aur unke paas 3 bits hain.

## Samasya samjho

- Counts tabhi shares bante hain jab unhe throws ke total se bhaag do.
- Logarithm ka base 2 hai, isliye unit bit hai.
- Count 0 wale face par `-1.0` print hota hai aur wo average se bahar rehta hai.

> **Note:** Is average ko dice ki entropy kehte hain. Ye sabse badi tab hoti hai jab saare faces barabar chance rakhte hon: 6 faces wale sahi dice ki 2.585 bits hai.

## Hal tak pahuncho

### Example 1: ek coin jo barabar nahi

Counts 1 aur 7 se shares 1/8 aur 7/8 bante hain. Surprise 3 bits aur 0.193 bits hain. Average 0.125 x 3 + 0.875 x 0.193 = 0.544 bits hai, sahi coin ke 1 bit se kaafi kam.

**Kyun ye example?** Kam aane wali side badi khabar deti hai, par itni kam baar aati hai ki average neeche rehta hai.

### Brute force

Faces par seedha loop har face ke liye ek logarithm leta hai, kul 50,000, isliye ye kaafi tez hai. Bas likhne mein lamba aur array step se dheema hai.

### Optimal

Counts ka sum lo. Jo faces aaye unhe true ya false ke array se mark karo. Un faces ke liye ek bata share matlab total bata count, isliye ek logarithm step se har surprise mil jaata hai. Shares se guna karke jod do. Shuru mein array ko `-1.0` se bhar do, to na aaye hue faces ka kaam 0 ke logarithm ke bina ho jaata hai.

## Code likho

Input padho, `face_surprise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: Surprises ka seedha mean lena. Tab hazaar throws mein ek baar aaya face utna hi weight paata hai jitna har doosre throw mein aane wala.

**Kam aane wale outcomes zyada bits dete hain, aur entropy wo hai jo ek throw par average mein milta hai.**
