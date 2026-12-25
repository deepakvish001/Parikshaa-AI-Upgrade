## Samasya

**Ek line ko do text fields aur numbers ki list mein kaise todein?**

```text
Input                Output
2                    12951|Surat|3|12
12951,Surat,5 0 7    22436|Kanpur|2|7
22436,Kanpur,-3 10   all 19
```

Pehli line se train `12951`, station `Surat` aur delays `5`, `0`, `7` milte hain, to count `3` aur total `12`. Doosri se `-3` aur `10`, total `7`. Sab milakar `19`.

## Samasya samjho

- Commas fields ko alag karte hain; spaces sirf delays ko.
- Zero bhi delay hai aur gina jaata hai; khaali field mein koi nahi.

> **Note:** yahan comma aur space ka matlab alag hai.

## Hal tak pahuncho

### Example 1: do words wala station

`12345,New Town,6  -2` ko stream mein daalo. Comma tak `getline` `12345` deta hai. Agla `New Town` deta hai, space ke saath. Bacha `6  -2`. `>>` `6` padhta hai, phir dono spaces chhod kar `-2`, phir fail hota hai kyunki kuch nahi bacha. To count `2` aur total `4`.

**Kyun ye example?** loop theek tab khatam hota hai jab read fail ho, isliye koi extra value nahi ginti.

### Brute force

Dono commas khud dhundo, line wahan kaato, aur teesre hisse par character by character chal kar numbers banao. Sahi hai par lamba, aur minus sign aur lagataar spaces mein galti aasaan hai.

### Optimal

`stringstream` string ko waise padhta hai jaise `cin` keyboard ko. Teesre argument `,` wala `getline` ek field leta hai. Aisi do calls ke baad sirf delays bachte hain, aur `while (ss >> x)` unhe padhta hai, kitne bhi spaces chhod kar, aur kuch na bachne par ruk jaata hai.

## Code likho

Input padho, `parseLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(length of one line) hai.

Aam galti: `while (!ss.eof())` likh kar andar padhna. Ant ka pata read fail hone ke baad hi chalta hai, isliye khaali field ek delay gin li jaati hai.

**Loop read par chalao, stream ke ant par nahi.**
