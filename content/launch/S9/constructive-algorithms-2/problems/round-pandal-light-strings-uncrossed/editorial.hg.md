## Samasya

**Har khambe par `d[i]` ladiyan bina kaate bandho, zyada se zyada `n` bundles me.**

```text
Input     Output
4         YES
3 2 2 1   3
          1 2 2
          3 1 1
          3 4 1
```

Khambe 1 aur 2, 2 ladiyan lete hain. Phir 4 sire bachte hain aur khambe 3 ko unme se 2 chahiye, to khambe 1 aur 4, khambe 3 se judte hain.

## Samasya samjho

- Ek ladi do alag khambon par ek ek sira leti hai.
- Same khambon ke beech ki ladiyan ek bundle hain.
- Ginti `10^9` tak hai, to ek ek ladi nahi likh sakte.

> **Note:** Total `3·10^13` ho sakta hai: 64-bit integers lo.

## Hal tak pahuncho

### Example 1: paanch khambe

Ginti 2, 2, 1, 1, 2, aadha 4. Khambe 1 aur 2, 2 lete hain (iske baad koi doosra 2 se upar nahi ja sakta). Bacha: khambe 3, 4, 5 par 1, 1, 2. Khambe 5, 4 ka aadha rakhta hai, to 3 aur 4 usse judte hain.

**Kyun ye example?** Ye wo pal dikhata hai jab ek khamba aadhe par pahunchta hai aur baaki sab tay ho jaata hai.

### Brute force

Har khambon ke jode ke liye har ladi ginti bina kaate aazmao. Sirf kuch chhoti ginti par chalta hai.

### Optimal

Ye tabhi mumkin hai jab total even ho aur koi khamba aadhe se zyada na maange. Zaroorat wale khambon ko gole ke kram me rakho. Is ring ke do padosiyon ke beech ki ladi baad me kabhi nahi kat sakti, kyunki unke beech sirf poore ho chuke khambe hain. Pehle do ko `t = min(d_u, d_v, half − M)` se jodo, jahan `M` baaki khambon ki sabse badi zaroorat hai, jo max segment tree se milti hai. Isse shart sach rehti hai. Har kadam ek khamba poora karta hai, ya ek khambe ko theek aadha bana deta hai; phir har doosra khamba apni saari zaroorat usi ko bhejta hai, aur ek khambe ki ladiyan aapas me nahi kattin. To zyada se zyada `n` bundles lagte hain.

## Code likho

Input padho, `hangStrings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-pandal-light-strings-unc-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: do sabse badi ginti ko jodna. Total to banta hai, par ladiyan kat jaati hain.

**Padosiyon ko jodo, aur dhyan rakho us par jo aadha banne wala hai.**
