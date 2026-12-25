## Samasya

**Jigs ke un non-empty groups ko gino jinka product perfect square hai.**

```text
Input     Output
3         1
6 10 15
```

6, 10, 15 akele ya jodi me kisi prime ko odd baar chhodte hain. Teeno milkar 900 dete hain, jo square hai.

## Samasya samjho

- Group jig numbers ka set hai, to barabar values alag ginti hain.
- Product square tab hai jab har prime even baar aaye.
- Khaali group nahi ginte.

> **Note:** Numbers `10^15` tak hain, to har ek ka square root tak trial division slow hai.

## Hal tak pahuncho

### Example 1: do bade shared factors

Jigs `p·q`, `q·r`, `p·r` lo, teen bade primes ke saath. Pehle do ka gcd `q` deta hai, jo unhe `p`, `q`, `r` me todta hai. Rows (1,1,0), (0,1,1), (1,0,1) ki rank 2 hai, to ek group chalta hai.

**Kyun ye example?** gcd kisi number ko akele factor kiye bina shared factors nikaal deta hai.

### Brute force

Har group multiply karke square test karo. `2^100` groups hain.

### Optimal

Pairwise coprime numbers ki list rakho. `x` jodne ke liye har ek se milao; `g > 1` common ho to us number ko hatao aur `g`, `b / g`, `x / g` queue me daalo. Total product ghat-ta hai, to ye khatam hota hai. Ab har `a[i]` base numbers ki powers ka product hai. Base numbers me koi prime common nahi, to product square tab hai jab har non-square base number ka exponent even ho. Jo base number khud square hai uska exponent kuch bhi ho. Parities ko bit rows likho, XOR par rank `r` nikaalo, aur valid groups `2^(n-r) - 1` hain.

## Code likho

Input padho, `squareSelections` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:square-tabletop-from-tile-coun-run]]

Time complexity O(B^2 · log V), B base numbers hai aur extra space O(B + n) hai.

Aam galti: chhote primes ke baad bache hisse ko prime maan lena. Aise do hisse ek bada factor share kar sakte hain.

**Parity wale sawaal ke liye coprime base primes jitna hi achha hai.**
