## Samasya

**`l` se `r` tak ke saare numbers mein, sirf sahi positions par, kul kitne set bits hain?**

```text
Input            Output
2                5
1 4 4294967295   2
1 4 1
```

Numbers 1 se 4 `001`, `010`, `011` aur `100` hain, jinme 1, 1, 2 aur 1 ones hain. Saare lamps sahi hon to jawab 5 hai. Sirf lamp 0 ho to odd numbers ginte hain, to jawab 2 hai.

## Samasya samjho

- Kharab lamp kuch nahi jodta, isliye sirf `working` wale bits gine jaate hain.
- Range ke dono sire shamil hain.

> **Note:** `r + 1` 4294967296 ho sakta hai, jo `uint32_t` mein nahi aata.

## Hal tak pahuncho

### Example 1: ek bit ginna

11 se chhote numbers mein bit 1 gino. Cycle mein 4 numbers hain: do mein bit 1 ki value 0, phir do mein 1. Gyarah numbers se do poore cycle bante hain, yaani 4, aur 3 numbers bachte hain, jinme se ek pehle half ke aage hai. To 11 se chhote 5 numbers mein bit 1 set hai: 2, 3, 6, 7 aur 10.

**Kyun ye example?** numbers par chalne ke bajaye har bit ke liye bas ek division lagta hai.

### Brute force

Har number par loop chalao aur uska sabse neeche wala set bit tab tak hatao jab tak wo zero na ho. Ek number ginna tez hai, par poori 32-bit range mein chaar arab se zyada numbers hain.

### Optimal

Ek helper likho jo `x` se chhote saare numbers ke flashes gine. Har sahi bit `b` ke liye `2^(b+1)` lambai ke poore cycles lo, har ek mein `2^b` ones, aur bache hisse ka wo bhaag jo `2^b` ke aage jaata hai. Jawab hai `r + 1` par helper minus `l` par helper. Saare jod `uint64_t` mein.

## Code likho

Input padho, `flashes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * 32) hai aur extra space O(1) hai.

Aam galti: total ya `r + 1` ko 32 bits mein rakhna, jo badi shift par chupchaap ghoom jaata hai.

**Jab range chalne ke liye bahut lambi ho, to ek baar mein ek bit gino.**
