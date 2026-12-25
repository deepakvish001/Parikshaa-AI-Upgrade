## Samasya

**Kin crates mein wanted fruit, safe field aur range wala wazan hai?**

```text
Input               Output
1                   2 33 1 4
4 10 20
2 mango guava
1 east
1 mango north 15
2 banana north 15
3 guava east 12
4 guava west 18
```

Sample 1 mein banana wanted nahi hai aur east field wala crate spray hua hai. Bache do crates 15 aur 18 kg ke hain, jinka total 33 hai.

## Samasya samjho

- Fruit ka rule "list mein ho" hai, field ka rule "list mein na ho".
- Wazan `low` chalta hai, wazan `high` nahi.
- Output ginti aur total se shuru hota hai.

> **Note:** range ke dono sire ek jaise nahi hain.

## Hal tak pahuncho

### Example 1: subah ki chhoti fasal

Wanted fruits guava aur chiku, sprayed field well, aur range 8 se 12 lo. Chaar crates: hill ka guava 8 kg; well ka chiku 10 kg; hill ka guava 12 kg; hill ka mango 9 kg. Fruit mask mango hatata hai. Field mask well wala crate hatata hai. Wazan mask 8 rakhta hai aur 12 hatata hai. Sirf pehla crate load hota hai.

**Kyun ye example?** har rule theek ek crate hatata hai.

### Brute force

Har row ke liye dono lists par chal kar ek ek naam milao, phir wazan milao. Ye sahi hai par loop ke andar loop chahiye.

### Optimal

`isin` poore column ke liye batata hai ki har value list mein hai ya nahi. Ulta jawab chahiye to aage `~` lagao. `between` range check karta hai; default mein dono sire shaamil hote hain, isliye `inclusive="left"` do. Teeno masks ko `&` se jodo.

## Code likho

Input padho, `crates_to_load` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + w + s) hai aur extra space O(n) hai.

Aam galti: `between` ke default par bharosa karna, jisse theek `high` kg wala crate bhi load ho jaata hai, ya `~` ki jagah `not` likhna.

**Code likhne se pehle har range ke dono sire padho.**
