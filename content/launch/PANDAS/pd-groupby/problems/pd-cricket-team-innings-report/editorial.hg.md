## Samasya

**Har team ke liye, guests samet, kitne chune gaye, kitno ne bat kiya aur kitne runs bane?**

```text
Input            Output
1                NOTEAM 2 2 55
5 2              Lions 2 2 30
Lions Ravi 30
Kites Meena NA
- Sonu 45
Lions Amit 0
- Pooja 10
```

Guests Sonu aur Pooja 55 banate hain aur sabse upar aate hain. Lions ke do innings se 30 hain, jinme ek 0 hai. Kites ki koi innings nahi, to wo bahar.

## Samasya samjho

- Missing `team` wale players bhi ek group hain.
- Missing `runs` picked mein ginta hai, batted mein nahi.
- Filter `batted` ko dekhta hai, numbers banne ke baad.

> **Note:** `0` aur `NA` bilkul alag hain: sirf `0` innings hai.

## Hal tak pahuncho

### Example 1: ek guest aur ek team

Aces ke scores `0` aur `NA`, ek guest ke 7, aur `m = 1`. Aces: picked 2, batted 1, total 0. NOTEAM: picked 1, batted 1, total 7. Dono filter paas karte hain, aur bade total wala NOTEAM pehle aata hai.

**Kyun ye example?** isme missing team, missing score aur zero teeno ek saath hain.

### Brute force

Team names ikattha karo, aur har ek ke liye har row par chal kar teeno numbers jodo. Sahi hai, par har team ke liye poori table padhta hai.

### Optimal

`dropna=False` ke saath group karo taaki guests rahein. Named aggregation lagao: picked ke liye `size`, batted ke liye `count`, total ke liye `sum`; `sum` missing values chhodta hai aur khaali group ko 0 deta hai. Phir missing team name ko `NOTEAM` se bharo, kaafi innings wali rows rakho, aur do columns par alag alag direction mein sort karo. Naam sort se pehle bharo, taaki ties sahi order hon.

## Code likho

Input padho, `team_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + g log g) hai aur extra space O(n) hai.

Aam galti: seedha `groupby` likhna, jo har guest ko chupchaap hata deta hai, ya jahan innings ginni hain wahan `size` lagana.

**Har groupby se do sawaal poochho: key kabhi missing hoti hai kya, aur main rows gin raha hoon ya values?**
