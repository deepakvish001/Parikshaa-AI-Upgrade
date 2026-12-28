## Samasya

**Har typed naam ke liye ek gaon chuno taaki slips aur steps milkar sabse kam cost dein.**

```text
Input                   Output
1                       95
3 2 30 1                raipur ranipur
rampur raipur ranipur
90 20 50 10
40 90 10 10
20 60 90 30
10 25 60 0
raipur ranpur
```

`ranpur` teeno gaon se barabar paas hai, isliye slips faisla nahi kar sakti; `raipur` se `ranipur` ka sasta step karta hai.

## Samasya samjho

- `step` mein cost hai, probability nahi: chhota matlab zyada aam.
- Jo typed naam pehle se sahi hai wo bhi badal sakta hai, agar route sasta ho jaaye.
- Candidates kabhi padosiyon par nirbhar nahi, sirf slips par.

> **Note:** Cost wahi hai jo logarithm probability se banata hai: probabilities guna hoti hain, costs judti hain.

## Hal tak pahuncho

### Example 1: do chhote naam

Gaon `ara` (0) aur `ari` (1), typed `arx ara`, `slip` 5, `far` 1, ant muft. Shuru ki cost 4 aur 1. Steps: 0 se 0 ki cost 9, 0 se 1 ki 1, 1 se 0 ki 2, 1 se 1 ki 1. Doosre naam ke liye baaki cost `ara` par 0 aur `ari` par 5 hai. Pehle ke liye `ara` par 5 + min(9, 6) = 11 aur `ari` par 5 + min(2, 6) = 7. Shuruaat ke saath: 15 aur 8. Route hai `ari ara`.

**Kyun ye example?** `arx` dono gaon se ek slip door hai, isliye sirf steps chun sakte hain.

### Brute force

Saare routes dekho. 5 candidates aur 20 naam par hi ye kareeb 95 million million hain.

### Optimal

Ek jagah ka gaon tay ho jaaye, to aage ka hissa ye nahi dekhta ki wahan kaise aaye. Isliye `rest[i, b]` rakho, jagah `i` par gaon `b` se ant tak ki sabse sasti cost. Ise aakhri jagah se peeche bharo; har jagah ek table plus ek row hai, aur har row ka minimum. Phir aage chalo aur wo sabse chhoti id lo jo cost banaye rakhe.

## Code likho

Input padho, `fix_route` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * V^2) hai aur extra space O(n * V) hai.

Aam galti: Aage se bharna aur peeche chalna. Cost sahi hoti hai, par ties aakhri jagah par tay hote hain.

**Vartamaan tay karo, to bhavishya beete kal ko bhool jaata hai.**
