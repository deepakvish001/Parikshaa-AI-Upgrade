## Samasya

**Saare pairs `i < j` ke liye `a[i] + a[j]` ke carries jodo.**

```text
Input   Output
3       2
9 1 8
```

Sample 1 me 9 aur 1 ka pair ek carry banata hai, 9 aur 8 ka pair ek, aur 1 aur 8 koi nahi. Total 2 hai.

## Samasya samjho

- Aage pass hua carry bhi ghanti bajata hai.
- Har pair ek baar judta hai, aur koi bill khud se nahi judta.
- Total ke liye 64 bits chahiye.

> **Note:** Carry sirf us column aur usse neeche ke columns par depend karta hai.

## Hal tak pahuncho

### Example 1: ek chain

`k = 2` ke saath 3, 5, 6 lo: mod 4 ke remainders 3, 1, 2 hain. Sorted: 1, 2, 3. Jinka sum kam se kam 4 hai wo pairs (1, 3) aur (2, 3) hain, to do pairs column 1 se carry banate hain.

**Kyun ye example?** Isse dikhta hai ki ek column upar wale columns dekhe bina gina ja sakta hai.

### Brute force

Har pair ko columns se jodo. 60000 bills me 1.8 billion pairs hain, har ek me 31 tak columns.

### Optimal

Column `k-1` carry banata hai ya nahi, ye sirf dono numbers ke neeche ke `k` bits par depend karta hai: theek tab jab `(a mod 2^k) + (b mod 2^k) >= 2^k` ho. To har `k` ka alag counting sawaal hai. Remainders sort karo. Ek pointer sabse chhote par aur ek sabse bade par rakho: sum `2^k` tak pahunche to bada wala left pointer se aage ki har value ke saath chalta hai, to unhe gin kar use neeche lao, warna left pointer badhao. Sabse badi value se upar ke columns me carry nahi hota.

## Code likho

Input padho, `bellRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-abacus-bell-carry-count-run]]

Time complexity O(B·n·log n) hai aur extra space O(n) hai.

Aam galti: carry sirf wahan ginna jahan dono bits 1 hain. Ek 1 aur aata hua carry bhi carry banate hain.

**Sum ka koi bit sirf neeche ke bits par depend karta hai, isliye remainders dekho.**
