## Samasya

**Sabse kam chaalon me tokriyan `a` se `b` banao, jahan ek tokri har doosri tokri se 1 kilo leti hai.**

```text
Input   Output
3       3
0 4 5   1 1 2
3 4 2
```

`0 4 5` se `3 4 2` ke liye teen chaalein chahiye: tokri 1, tokri 1, tokri 2.

## Samasya samjho

- Chaal har tokri ko 1 ghatati hai aur chuni hui me `k` jodti hai.
- To chaalon ka kram raasta badalta hai, ant kabhi nahi.
- Koi tokri 0 se neeche nahi ja sakti.

> **Note:** Har chaal se pehle aur baad me total wazan same rehta hai.

## Hal tak pahuncho

### Example 1: teen tokriyan, ek khaali

a = 2 0 3 aur b = 1 2 2 lo. Badlav -1, 2, -1 hain, sab modulo 3 me barabar. Sabse kam chaal 1 hai: tokri 2 chuno aur tokriyan 1 2 2 ho jaati hain. Agar pehle koi aur tokri chunni padti, to khaali tokri 2 us chaal ko namumkin kar deti.

**Kyun ye example?** Isse dikhta hai ki ant check karna aasaan hai par kram phir bhi maayne rakhta hai.

### Brute force

Saari haalatein breadth first search karo. Total wazan ke saath haalatein bahut tezi se badhti hain.

### Optimal

`m` chaalon me tokri `i` ke `x[i]` picks ho to `b[i] = a[i] - m + k·x[i]`. Isliye saare `a[i] - b[i]` modulo `k` me `m` ke barabar hain, aur `m` sabse bade `a[i] - b[i]` se kam nahi. Aisa sabse chhota `m` lo. Tokri `i` ka pick number `t` chaal `a[i] + k·t + 1` tak hona chahiye, warna tokri 0 se neeche jayegi. Ye deadline wale ek-ek chaal ke kaam hain, to deadline ke kram me karna tab chalta hai jab koi bhi kram chalta ho. Bada `m` sirf kaam badhata hai, madad nahi karta.

## Code likho

Input padho, `refillMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:refill-one-bin-from-all-others-run]]

Time complexity O(k + m) hai aur extra space O(k + m) hai.

Aam galti: bina check kiye chaalein print karna ki tokriyan non-negative rehti hain.

**Pehle remainders se ginti, phir deadline se kram.**
