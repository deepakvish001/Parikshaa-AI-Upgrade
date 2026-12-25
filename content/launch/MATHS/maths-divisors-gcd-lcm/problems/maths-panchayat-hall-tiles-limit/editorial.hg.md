## Samasya

**m tak ki sabse badi square side nikaalo jo a aur b dono ko divide kare, aur tiles gino.**

```text
Input      Output
72 108 6   6 216
```

72 by 108 farsh ke liye common sides 36 ke divisors hain. 6 tak sabse badi side 6 hai, jisse 12 guna 18, yaani 216 tiles lagte hain.

## Samasya samjho

- Tile ki side tabhi fit hoti hai jab wo dono lambai ko divide kare.
- Lambi side se hamesha kam tiles lagte hain.
- Banane wale ki limit `m` farsh se chhoti ya badi ho sakti hai.

> **Note:** Tiles ki ginti 10^12 tak ja sakti hai, isliye guna 64 bit me karo.

## Hal tak pahuncho

### Example 1: aisi limit jo divisor nahi hai

40 by 60 ka farsh aur limit 15 lo. Greatest common divisor 20 hai, aur uske divisors 1, 2, 4, 5, 10 aur 20 hain. Limit 15 inme nahi hai, to best side 10 hai. Isse 4 guna 6, yaani 24 tiles lagte hain.

**Kyun ye example?** Isse dikhta hai ki gcd aur limit me se chhota number hamesha chalne wali side nahi hota.

### Brute force

Limit se neeche ki taraf har side try karo. Ye das lakh tak check hain; yahan chal jaata hai, par problem ki banawat ka fayda nahi uthata.

### Optimal

Euclid `(x, y)` ko `(y, x % y)` karte hue `g`, yaani greatest common divisor, deta hai. Koi number `a` aur `b` dono ko theek tab divide karta hai jab wo `g` ko divide kare: wo raaste ke har remainder ko divide karta hai, aur `g` unhi steps se banta hai. To sirf `g` ke divisors matter karte hain. Jab tak `d * d <= g`, `d` chalao, aur har divisor par `d` aur `g / d` dono ko limit se milao. Sabse bada fit hone wala rakho, phir jawab `(a / side) * (b / side)` tiles hai. Isme karib ek hazaar steps lagte hain.

## Code likho

Input padho, `fewestTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-panchayat-hall-tiles-lim-run]]

Time complexity O(log min(a, b) + sqrt g) hai aur extra space O(1) hai.

Aam galti: `g` aur `m` me se chhote ko side maan lena, jo shayad farsh ko divide hi na kare.

**Do numbers ke common divisors unke gcd ke divisors hi hote hain.**
