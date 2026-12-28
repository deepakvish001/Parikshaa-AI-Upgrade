## Samasya

**Har order ko dabao, phir naye orders ko purane orders ke beech aur chaudai se naapo.**

```text
Input    Output
1        1.000000 0.000000
5 2 2    -1.500000 0.693147
3 5
0 5
1023 5
7 5
1 5
15 5
-1 11
```

Pehla column dabkar log 2 ka 0, 1, 2, 3 aur 10 guna banta hai. Uska beech 2 aur chaudai 2 hai, isliye 15 (log 2 ka 4 guna) 1 par aata hai.

## Samasya samjho

- Rows orders hain aur columns items, isliye har column ka apna beech aur apni chaudai hai.
- Negative boriyan asli data hain aur unka sign wahi rehta hai.
- 0 chaudai 1 ban jaati hai, isliye koi cell zero se divide nahi hota.

> **Note:** Mean aur standard deviation dono ko ek shaadi ka order kheench leta. Beech aur chauthai wali jagah par uska asar na ke barabar hai.

## Hal tak pahuncho

### Example 1: chai ki dukaan ke orders

Purane orders 0, 3 aur 15 dabkar log 2 ka 0, 2 aur 4 guna hain. Chauthai par 1 aur 3 hain, beech 2, chaudai 2. Naya order 255 yaani 8, to z = (8 - 2) / 2 = 3.

**Kyun ye example?** Log kat jaata hai, isliye har number bina calculator ke jaanch sakte ho.

### Brute force

Loop mein ek ek column lo, sort karo aur har cell ko alag se badlo. Jawab sahi hai, par har cell par Python ka ek step lagta hai.

### Optimal

Sign guna size ka `np.log1p` poori table ko ek line mein daba deta hai. `np.quantile` `axis=0` ke saath purani table ke liye `d` lambai ki teen rows deta hai. Wo nayi table ke columns se mel khaati hain, isliye ek subtraction aur ek division mein kaam poora. 0 chaudai pehle badal di jaati hai.

## Code likho

Input padho, `calm_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · (n log n + m)) hai aur extra space O((n + m) · d) hai.

Aam galti: Kachchi boriyon par quantile nikal kar baad mein dabana. Quantile do numbers ke beech pade to boriyon ka aadha raasta log ke baad aadha nahi rehta.

**Pehle dabao, beech aur chaudai purani rows se seekho, aur tabhi nayi rows ko chhuo.**
