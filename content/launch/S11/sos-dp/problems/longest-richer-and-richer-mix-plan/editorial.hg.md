## Samasya

**Strictly badhte packets ka sabse lamba plan nikaalo aur aise plans gino.**

```text
Input       Output
5 3         3 3
1 3 3 5 7
```

Set 1 se plan shuru hota hai. Uske baad 3 aur 5 aa sakte hain, aur 3 ke do packets hain. 7 inme se kisi ke bhi baad aata hai. To lambai 3 ke 3 plans hain.

## Samasya samjho

- Har agle packet me pichhla wala aur kuch zyada hota hai.
- Barabar packets ek ke baad ek nahi aa sakte, par alag plans dete hain.
- Sirf sabse badi lambai wale plans ginte hain.

> **Note:** Numbers ka kram safe kram hai: `v` ke andar wala set hamesha chhota number hota hai.

## Hal tak pahuncho

### Example 1: jump wale sets

3 nutrients ke saath packets 0, 6 aur 6 hain. Set 0 ki lambai 1 aur 1 plan hai. Store me 6 se ek nutrient kam wala koi set nahi, par 0 to 6 ke andar hai. To set 6 ki lambai 2 aur 1 · 2 = 2 plans hain.

**Kyun ye example?** Isse har step par sirf ek nutrient hatane wala idea toot jaata hai.

### Brute force

Har do packets ko compare karo, 10^10 pairs. Har set ke saare submasks chalna karib 129 million steps hai, slow language me bahut dheema.

### Optimal

`v` ke liye uske saare proper subsets par best lambai aur plans ki ginti chahiye, aur wo values un sets ke hone ke baad hi pata chalti hain. `part[i][v]` rakho: `v` ke un subsets ka best jo `v` se sirf `i` se neeche ke bits me alag ho sakte hain. Har proper subset ka ek sabse uncha missing bit `i` hota hai, to wo theek ek `part[i][v without bit i]` me hai. Inhe jodo: lambi lambai jeetti hai, barabar lambai ki ginti judti hai. `v` ki lambai usse ek zyada hai, aur ginti `v` ke packets ki sankhya se guna hoti hai. Phir khud `v` aur neeche ke parts se `v` wale `part[i][v]` bharo.

## Code likho

Input padho, `longestPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-richer-and-richer-mix-run]]

Time complexity O(n + 2^m · m) hai aur extra space O(2^m · m) hai.

Aam galti: ek bit neeche jaakar saare ek-bit chhote sets ki ginti jodna, jisse jumps chhoot jaate hain aur set do baar gin sakta hai.

**Jab DP khud ko hi feed kare, to subset sums chalte-chalte layer by layer banao.**
