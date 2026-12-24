## Samasya

**Har merge notice ke baad un student jodon ki ginti print karo jo ek club me hain.**

```text
Input   Output
5 4     1
1 2     2
3 4     6
2 4     6
3 1
```

Notices 1-2 aur 3-4 ek-ek pair banate hain. Notice 2-4 2 size wale do clubs ko jodta hai, to 4 naye pairs bante hain aur total 6 ho jaata hai. Notice 3-1 kuch nahi badalta.

## Samasya samjho

- Pair ek hi baar ginte hain, aur tabhi jab dono students ek club me hon.
- Sab akele shuru karte hain, to total 0 se shuru hota hai.
- 100000 students par total lagbhag 2.4 billion ho sakta hai.

> **Note:** Bane hue pairs kabhi khatam nahi hote, kyunki clubs tootte nahi.

## Hal tak pahuncho

### Example 1: teen ka club do wale club se milta hai

Maan lo 3 aur 2 size ke clubs hain, jinme 3 pairs aur 1 pair hai. Merge ke baad 5 ke club me 10 pairs hain. Naye pairs 10 minus 4 yaani 6 hain, jo 3 times 2 ke barabar hai.

**Kyun ye example?** Isse dikhta hai ki sirf dono sizes ka product jodna hai, clubs ke andar chahe jo ho.

### Brute force

Har notice ke baad har club ka size gino aur s times s minus 1 by 2 jodo. Ye har notice par n kaam hai.

### Optimal

Disjoint set union rakho jisme har leader par club ka size ho, aur ek total. Notice par dono leaders dhoondo. Same hon to total dobara print karo. Warna ek club ka har student doosre ke har student se jodi banata hai, to sizes ka product jodo, phir chhote club ko bade ke neeche lagao.

## Code likho

Input padho, `pairCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pairs-who-can-now-meet-run]]

Time complexity O(n + m · α(n)) hai aur extra space O(n) hai.

Aam galti: total ya product ko 32-bit integer me rakhna.

**x aur y ke merge se x times y naye pairs bante hain.**
