## Samasya

**Har n turns ki disha chuno taaki dot khaanche t par ruke, aur anticlockwise turns kam se kam hon.**

```text
Input    Output
5 20 3   2
         5 1
```

Saare clockwise ka total 15 hai. 20 khaanchon wale chaak par khaancha 3 chahiye, to 12 gayab karna hai. Yaani sum 6 wale turns palto: 5 aur 1.

## Samasya samjho

- Turn `i` dot ko `i` khiskata hai; sirf disha tumhare haath me hai.
- Sirf aakhri khaancha matter karta hai, isliye totals modulo `m` compare hote hain.
- Print hone wali list me sirf anticlockwise turns hote hain.

> **Note:** Turn i palatne se total 2i badalta hai, i nahi.

## Hal tak pahuncho

### Example 1: odd khaanchon wala chaak

n = 3, m = 3, t = 2 lo. Saare clockwise se 6 milta hai. Gap (6 - 2) mod 3 = 1 hai, jo odd hai. Chaak me 3 khaanche hain, to gap 4 bhi wahi baat hai. Ab k = 2: turn 2 palto. Total 1 - 2 + 3 = 2.

**Kyun ye example?** Isse dikhta hai ki khaanche odd hon to odd gap se kahani khatam nahi hoti.

### Brute force

Anticlockwise turns ke saare sets chhote se bade tak aazmao. Ye 2^n hain, to n = 100000 se bahut pehle hi ye thap ho jaata hai.

### Optimal

Maano S = n(n+1)/2. Sum k wale turns palatne par S - 2k milta hai. To 2k, modulo m, S - t ke barabar hona chahiye. need = (S - t) mod m lo. Agar odd hai to m odd hone par m jod do; m even ho to jawab nahi. Phir k = need / 2 sabse chhota chunav hai, aur ye S se bada nahi hona chahiye. S tak har k 1..n se ban jaata hai. n se neeche aate hue jo number abhi fit ho use lete jao, to sabse kam numbers lagte hain. Chhote k ko kabhi zyada numbers nahi chahiye, isliye yahi k sabse achha hai.

## Code likho

Input padho, `turnWheel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:potter-wheel-reach-painted-not-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: S ko 32-bit integer me rakhna. n = 100000 par ye lagbhag 5 billion hai.

**Sab-plus wali haalat se flips gino; tab sign wala sawaal 1..n ka subset sum ban jaata hai.**
