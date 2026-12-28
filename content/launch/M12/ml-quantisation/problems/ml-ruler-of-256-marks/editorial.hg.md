## Samasya

**Data par 256 nishaan wala ruler lagao, har value ka sabse paas wala nishaan store karo, aur values wapas padho.**

```text
Input                   Output
1                       0.020000000 50
3                       0 67 255
-1.0000 0.3330 4.1000   -1.000000 0.340000 4.100000
```

Width 5.1 hai, isliye nishaan 0.02 ki doori par hain aur 0 nishaan 50 par hai; value 0.333, 0 se 16.65 gap door hai aur nishaan 67 par jaati hai, jo 0.34 padha jaata hai.

## Samasya samjho

- Scale real number hai; zero point aur codes whole numbers hain.
- Ruler mein 0 hamesha hota hai, chahe data mein na ho.
- Wapas padhi hui value asli value se zyada se zyada lagbhag aadha gap door hoti hai.

> **Note:** Zero ka apna nishaan isliye hai ki models mein theek zero bahut hote hain, padding se aur ReLU se. Agar 0 wapas 0.004 ban kar aaye, to wo chhota error hazaaron baar judega.

## Hal tak pahuncho

### Example 1: teen garam din

Values 10, 20 aur 51. Neeche ka sira 0 tak badhaya, isliye width 51 hai, scale 0.2 aur zero point 0. Codes 50, 100 aur 255 hain, aur teeno bilkul sahi wapas aate hain.

**Kyun ye example?** Data mein 0 nahi hai, isliye dikhta hai ki range badhane se kya hota hai.

### Brute force

Values par ek ek karke chalo aur Python loop mein har ek ko round karo. Ye sahi hai, aur dheema sirf isliye ki har step Python ka hai.

### Optimal

`min` aur `max` se dono sire nikalo, aur unhe itna badhao ki 0 andar aa jaaye. Agar dono barabar hain to sab kuch 0 hai: scale 1 aur zero point 0 lo. Warna scale nikalo, phir zero point ko ek round kiya hua number banao. Ab `x / scale` poore array par chalta hai; round karo, zero point jodo aur clip karo. Wapas aate waqt pehle zero point ghatao, phir multiply karo.

## Code likho

Input padho, `ruler_codes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `(x - lo) / scale` ko round karna. Ye neeche ke sire se naapta hai, jo do nishaanon ke beech ho sakta hai, isliye kuch codes ek se galat hote hain aur 0 theek 0 nahi rehta.

**Zero point ko ek baar round karo, aur har value ko usi se naapo.**
