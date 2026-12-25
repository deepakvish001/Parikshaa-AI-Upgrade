## Samasya

**Wo non-empty squads gino jinki sabse chhoti plus sabse badi speed value limit ke andar ho.**

```text
Input        Output
5 11         11
9 3 11 5 1
```

Sorted values `1, 3, 5, 9, 11` hain. Sabse chhota 1 ho to sabse bada 9 tak ja sakta hai, to 3, 5, 9 azaad hain: 8 squads. Sabse chhota 3 ho to sirf 5 tak: 2 squads. 5 akela: 1. Kul 11.

## Samasya samjho

- Squad players se banti hai, isliye alag jagah par barabar values alag gini jaati hain.
- Akela player sabse chhota bhi hai aur sabse bada bhi.
- Jawab `998244353` se modulo hota hai.

> **Note:** Input me players ka order badalne se safe squads nahi badalti.

## Hal tak pahuncho

### Example 1: chaar players aur ek limit

Values `2, 4, 6, 7` aur limit 9 lo. 2 wala player 7 ke saath chal jaata hai, to 4, 6 aur 7 azaad hain: `2^3 = 8` squads. Phir 4 aur 7 se 11, to 7 hatao. 6 ke saath 10, to 6 hatao. Ab akela 4 se 8 banta hai, fit: 1 squad. Kul 9.

**Kyun ye example?** Isme right pointer chalta hai aur aakhir me ek akela player bachta hai, jo aksar chhoot jaata hai.

### Brute force

Har group banao aur check karo. n players ke 2^n groups hote hain, to sirf karib 20 players chal sakte hain.

### Optimal

Values sort karo. `i` sabse chhote par aur `j` sabse bade par rakho. `a[i] + a[j]` fit ho to `a[i]` ko rakhte hue uske baad se `j` tak ke `j - i` players ka har choice safe hai: `2^(j - i)` jodo aur `i` badhao. Warna `a[j]` aage ke kisi `i` ke liye bhi bada hai, to `j` ghatao. Do ki powers prime se modulo karke pehle bana lo.

## Code likho

Input padho, `countSquads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-count-safe-squads-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `i < j` likhna, jisse ek player wali squad chhoot jaati hai, ya shift jo overflow kare.

**Sort karne ke baad squads ka poora set ek power of two se gin jaata hai.**
