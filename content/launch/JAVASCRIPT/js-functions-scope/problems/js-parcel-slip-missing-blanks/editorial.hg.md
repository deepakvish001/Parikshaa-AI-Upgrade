## Samasya

**Kaunsa function slip ke sirf khaali box bharta hai, us call ke waqt ki taaza values se?**

```text
Input          Output
5 3            4 5 20 101
book 4 - - -   4 7 28 102
board 7        tokens 2
book 4 - - -
```

Subah ka rate 5 hai, isliye weight 4 ka 20 lagta hai. Phir board 7 ho jaata hai, aur wahi khaali slip 28 ki hoti hai. Har khaali token agla number leta hai.

## Samasya samjho

- `-` tumhare function mein `undefined` ban kar aata hai, aur sirf wahi khaali hai.
- Diya hua `0` asli value hai: free rate, maaf fee, token number zero.
- `nextToken()` har call par kuch badal deta hai.

> **Note:** fee isi slip ke rate se banni chahiye, chahe rate diya gaya ho ya bhara gaya.

## Hal tak pahuncho

### Example 1: free parcel

Board rate 10 lo aur slip: weight 6, rate 0, fee khaali, token khaali. Rate 0 diya gaya hai, isliye `officeRate()` se nahi poochte. Fee 6 guna 0, yaani 0. Token khaali hai, to ek naya token liya aur print hota hai.

**Kyun ye example?** `||` wala check 0 ko phenk deta aur 60 charge karta.

### Brute force

Body ke upar teen `if (x === undefined)` lines likho. Jawab sahi hai, par parameter list se pata nahi chalta ki kya optional hai.

### Optimal

Har value ko parameter list mein default bana kar likho. JavaScript default tabhi chalata hai jab argument `undefined` ho, aur har aisi call par dobara chalata hai, isliye `officeRate()` taaza board dekhta hai aur `nextToken()` zaroorat par hi chalta hai. Defaults baayein se daayein bharte hain, isliye `fee = weight * rate` ko final rate milta hai.

## Code likho

Input padho, `makeParcel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per call hai aur extra space O(1) hai.

Aam galti: khaali box `||` se bharna, ya program ke shuru mein board rate ek constant mein rakh lena.

**Default ek expression hai jo har call par chalta hai, ek baar save ki hui value nahi.**
