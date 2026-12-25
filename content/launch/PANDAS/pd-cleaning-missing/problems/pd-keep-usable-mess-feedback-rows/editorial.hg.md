## Samasya

**Roll number aur rating dono wali parchiyan kaise rakhein?**

```text
Input        Output
1            2 1 3
3
12 4 good
15 - late
21 5 tasty
```

Parchi 1 aur 3 poori hain. Parchi 2 par rating nahi, isliye do parchiyan rehti hain: 1 aur 3.

## Samasya samjho

- `roll` aur `rating` zaroori hain.
- `comment` khaali ho sakta hai.
- Rating 0 asli rating hai.

> **Note:** khaali comment aam baat hai aur is wajah se student ka vote nahi katna chahiye.

## Hal tak pahuncho

### Example 1: chup par poori parchi

Teen parchiyan lo: (roll 3, rating 2, comment nahi), (roll nahi, rating 5, "good") aur (roll 4, rating nahi, "ok"). Pehli mein dono zaroori hisse hain, wo rehti hai. Doosri mein roll aur teesri mein rating nahi, to dono hat jaati hain.

**Kyun ye example?** bachne wali akeli parchi wahi hai jisme comment nahi.

### Brute force

Har parchi ke dono hisse haath se check karo aur sahi slip numbers jama karo. Ek pass mein ho jaata hai; DataFrame par ek method yahi baat keh deta hai.

### Optimal

`dropna` missing value wali rows hatata hai. `subset=["roll", "rating"]` ke saath wo sirf inhi columns ko dekhta hai, aur default mein inme ek blank bhi row hatane ko kaafi hai. Ye naya frame lautata hai, rows ka order rakhta hai, aur bina row wale frame par bhi chalta hai.

## Code likho

Input padho, `usable_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bina subset ke `dropna()` lagana, jisse chup students hat jaate hain; ya `how="all"` jodna, jisse ek zaroori hisse ke bina wali parchi bach jaati hai.

**Jo columns sach mein chahiye, unhe `subset` mein likho.**
