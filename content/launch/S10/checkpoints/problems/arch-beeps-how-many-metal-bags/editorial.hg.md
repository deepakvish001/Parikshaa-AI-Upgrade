## Samasya

**Kam se kam aur zyada se zyada metal bags batao jo saari readings aur khole bags se match karein.**

```text
Input      Output
8 2        2 4
11111110
00010000
```

Bags 1, 2, 3 aur 5 allowed hain. Chaaron saath me maximum dete hain. Bags 3 aur 5 kaafi hain.

## Samasya samjho

- Chup reading apni poori window ban karti hai.
- Khola hua bag sirf khud ko ban karta hai.
- Har beep ko uski window me kam se kam ek allowed metal bag chahiye.

> **Note:** Ek allowed bag jodne se koi chup reading kharab nahi hoti.

## Hal tak pahuncho

### Example 1: beech me ek mana jagah

5 bags, r = 2, saare beeps aur bag 3 khola hua. Position 3 ka ek bag kaafi hota, par wo ban hai. Bag 2 bags 1 se 4 tak pahunchta hai aur bag 5 chhoot jaata hai, to do bags chahiye.

**Kyun ye example?** Isse dikhta hai ki beeps ki ginti ko window length se divide karna kaafi nahi.

### Brute force

Metal bags ka har set aazmana 2 ki power n hai.

### Optimal

Pehle chup readings ke prefix counts se allowed bags nikaalo. Sab me metal ho to jo beep ho sakta hai wo hota hai, to unki ginti maximum hai. Minimum ke liye beeps left se scan karo. Pehle bina samjhe beep ko apni window me ek bag chahiye; sabse daayein allowed bag kisi bhi doosre jitna ya zyada cover karta hai. Koi na ho to -1.

## Code likho

Input padho, `metalRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:arch-beeps-how-many-metal-bags-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ye check karna bhool jaana ki chuna bag sach me beep se r ke andar hai.

**Barabar size ki windows ko kam points se chhoona ho, to har point jitna daayein ho sake lo.**
