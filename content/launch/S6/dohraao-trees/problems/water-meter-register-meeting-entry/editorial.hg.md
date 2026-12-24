## Samasya

**Register ke do numbers ke liye wo aakhri entry batao jisse dono search guzarte hain.**

```text
Input                  Output
7 4                    30
50 30 70 20 40 60 80   50
20 40                  70
20 80                  40
60 70
40 40
```

20 aur 40 ke search 50, 30 par jaakar alag hote hain. 60 aur 70 me 60 ka search 70 se guzarta hai, to jawab 70 hai.

## Samasya samjho

- Tree jodne ke order se tay hota hai.
- Do numbers me se ek khud jawab ho sakta hai.
- Barabar numbers par jawab wahi number hai.

> **Note:** Kram se jode gaye register ka tree ek lambi line hota hai, to tree par chalna bahut slow ho sakta hai.

## Hal tak pahuncho

### Example 1: chhota register

8, 3, 10, 1, 6 lo aur 1 aur 6 pucho. 1 se 6 ke beech numbers 1, 3 aur 6 hain. Inme sabse pehle 3 joda gaya, aur sach me dono search 8, 3 par jaakar alag hote hain.

**Kyun ye example?** Upar wali entry 8, 3 se pehle jodi gayi par range ke bahar hai, to dono search use ek hi side paar karte hain.

### Brute force

Register shuru se padho aur a aur b ke beech ka pehla number print karo. 50000 questions par ye 5 billion comparisons tak ja sakta hai.

### Optimal

Range ke bahar wali entry dono search ko ek hi taraf bhejti hai. Range ke andar ki pehli entry unhe alag karti hai ya unme se ek hai. To jawab range ka sabse pehle joda number hai. Numbers sort karo aur unke time sparse table me range minimum ke liye rakho.

## Code likho

Input padho, `meetingEntries` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-meter-register-meeting-e-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: sirf a aur b ke strictly beech wale numbers lena.

**Insertion se bane search tree me pehle ka matlab upar.**
