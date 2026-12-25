## Samasya

**Lagataar slots ki sabse lambi line batao jinme har ek me kam se kam `need` volunteers hon.**

```text
Input   Output
7 3 3   3
1 4 2
3 6 1
2 3 2
```

Teeno teams jodne ke baad slots me 2, 4, 5, 3, 1, 1 aur 0 volunteers hain. 3 ya zyada wale slots 2, 3 aur 4 hain.

## Samasya samjho

- Team apna pehla aur aakhri dono slot dhakti hai.
- Sirf bina toote line gini jaati hai.
- Koi safe slot na ho to jawab 0 hai.

> **Note:** Saari teams sawaal se pehle pata hain, to ginti ek baar end me banayi ja sakti hai.

## Hal tak pahuncho

### Example 1: beech me gap wali do lines

`n` = 6, `need` = 2 aur teams (1, 2, 2) aur (4, 6, 3) lo. Badlaav slot 1 par +2, slot 3 par -2, slot 4 par +3 aur slot 7 par -3 hain. Running sum 2, 2, 0, 3, 3, 3 hain. Lines ki lambai 2 aur 3 hai, to jawab 3 hai.

**Kyun ye example?** Lambi line gap ke baad aati hai, to lambai zero hokar dobara shuru honi chahiye.

### Brute force

Har team ke liye `l` se `r` tak har slot me `v` jodo. Lambi teams me ye karib `4 · 10^9` jod hain.

### Optimal

Sirf badlaav rakho: slot `l` par `+v` aur slot `r + 1` par `-v`. Kisi slot tak in badlaavon ka running sum wahan ke volunteers ki ginti hai. Usi walk me safe slot par line ek badhao, warna 0 karo. Sabse badi line yaad rakho. Total `4 · 10^8` tak jaata hai, jo fit hota hai, par 64-bit ek safe aadat hai.

## Code likho

Input padho, `longestCovered` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:school-fair-volunteer-cover-ru-run]]

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `-v` slot `r` par rakhna, jisse team ek slot pehle hat jaati hai.

**Pehle range ke jod, baad me ek running sum.**
