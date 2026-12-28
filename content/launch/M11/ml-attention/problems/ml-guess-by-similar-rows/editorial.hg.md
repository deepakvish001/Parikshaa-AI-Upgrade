## Samasya

**Purani rows ke weighted vote se har nayi row ki class ka andaza lagao, temperature purani rows se hi chuno, aur 100 mein kam se kam 85 baar sahi raho.**

```text
Input                Output
8 2 4 4              0 3 1 2
3.0000 3000.0000 0
3.2000 3500.0000 0
3.1000 7000.0000 1
2.9000 6500.0000 1
5.0000 3200.0000 2
4.9000 2900.0000 2
5.2000 7100.0000 3
5.0000 6400.0000 3
3.1000 3100.0000
5.1000 6900.0000
3.0000 6800.0000
4.8000 3300.0000
```

Dono columns ek scale par aa jaayein to har nayi row ke paas ek hi class ke do purane padosi hain, isliye unke vote 0, 3, 1 aur 2 dete hain.

## Samasya samjho

- Purani rows keys hain, aur labels one-hot rows ki tarah values.
- Kuch purane labels galat hain, isliye sirf sabse paas wali row par bharosa nahi karna.
- Nayi rows par wahi mean aur spread lagta hai jo purani rows ka hai.

> **Note:** Asli attention aisi matrices seekhta hai jo tay karti hain ki doori mein kaunse numbers maayne rakhte hain; yahan scale aap haath se rakhte ho.

## Hal tak pahuncho

### Example 1: ek line par teen purani rows

Purani rows 0 (class A), 1 (class B), 3 (class B), nayi row 0.4, T = 1. Squared distances 0.16, 0.36, 6.76. Exponentials 0.8521, 0.6977 aur 0.0012 hain. Class A ko 0.8521, class B ko 0.6989: andaza A hai. T = 100 par teeno lagbhag barabar bolte hain aur B do ke muqable ek se jeetta hai.

**Kyun ye example?** Isse dikhta hai ki sirf temperature badalne se jawab badal sakta hai.

### Brute force

Plain Python mein ek-ek row ke liye vote karo, har purani row, har doosri row aur har temperature ke saath. 1500 rows aur chhe temperatures par ye 13 million exponentials hain.

### Optimal

Purani rows ka mean ghatao aur spread se divide karo, 0 spread ki jagah 1 rakho. Purani rows ke beech squared distances ki table banao aur uska diagonal infinity se chhupao. Har temperature ke liye table ko weights mein badlo, one-hot labels se multiply karo aur sahi andaze gino. Jeetne wala temperature nayi rows se purani rows wali table par lagao.

## Code likho

Input padho, `guess` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(c n^2 + n m) for c temperatures hai aur extra space O(n^2 + n m) hai.

Aam galti: Temperature jaanchte samay row ka apna label vote mein rakhna. Tab sabse chhota temperature 100 percent laata hai aur har galat label copy karta hai.

**Memory apna temperature sirf un rows par jaanche jinhe khud ko sunne ki ijaazat nahi.**
