## Samasya

**Size ke saath kiraye ki sabse achhi seedhi line ka slope aur intercept nikalo.**

```text
Input        Output
1            3.000000000 40.000000000
3
20 30 40
90 150 150
```

Size 20 wala flat average size se 10 neeche aur average kiraye se 40 neeche hai, isliye wo chadhti line maangta hai. Sab milkar slope 3 aur intercept 40 dete hain.

## Samasya samjho

- Slope ek square metre ke liye sau rupayon mein hai.
- Intercept zaroori nahi ki kisi ka asli kiraya ho; wo bas line ki oonchai tay karta hai.
- Size barabar hon to koi slope dikhta hi nahi, isliye average kiraya jawab hai.

> **Note:** Line hamesha average flat se guzarti hai. Isi wajah se intercept dono average se milta hai.

## Hal tak pahuncho

### Example 1: do chhote kamre aur ek hall

Sizes 10, 20, 60 aur kiraye 40, 50, 120. Average 30 aur 70 hain. Farq -20, -10, 30 aur -30, -20, 50 hain. Upar ka sum 600 + 200 + 1500 = 2300 aur neeche ka 400 + 100 + 900 = 1400. Slope 1.642857 hai aur intercept 20.714286.

**Kyun ye example?** Sizes barabar doori par nahi hain, isliye door wala flat paas walon se zyada kheenchta hai.

### Brute force

Sirf x, y, xy aur x square ke poore numbers wale sum rakho aur khole hue formule mein daalo. Ek hi pass lagta hai aur line wahi milti hai.

### Optimal

Average ek baar ghatao, phir dono sum arrays ka guna aur ek jod hain. Divide karne se pehle neeche wala sum dekho. Kaam sirf flats ki ginti ke saath badhta hai.

## Code likho

Input padho, `rent_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sabse chhote aur sabse bade flat ko line se jod dena. Isse beech ke saare flats chhoot jaate hain, aur kinare ka ek ajeeb kiraya sab bigaad deta hai.

**Dono columns ko centre karo, dono sum divide karo, phir average se oonchai tay karo.**
