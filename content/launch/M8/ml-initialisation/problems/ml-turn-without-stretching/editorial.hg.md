## Samasya

**Raw matrix se aisa matrix banao jiski directions right angle par aur barabar length ki hon, aur dekho ki wo ek vector ko kitna kheenchta hai.**

```text
Input     Output
2         -1.20000000 1.60000000
2 2 2     1.60000000 1.20000000
-3 1      2.00000000
4 7       -1.00000000 0.50000000 1.00000000
1 1       1.00000000
1 3 1.5
-2 1 2
0 0 3
```

Case 1 mein columns (-0.6, 0.8) aur (0.8, 0.6) bante hain, dono guna gain 2. Wo right angle par hain, isliye har vector, (1, 1) bhi, theek 2 guna lamba hota hai.

## Samasya samjho

- Lambe matrix ke columns perfect hote hain, chaude matrix ki rows.
- Doosra rule kram tay karta hai: koi vector apne baad wale ko use nahi karta.
- Chaude matrix mein stretch 0 se gain tak kuch bhi ho sakta hai.

> **Note:** Sign palatne se koi length nahi badalti, par weights badal jaate hain. Signs ka rule na ho to ek hi seed se do machines do alag starts de sakti hain.

## Hal tak pahuncho

### Example 1: plane mein do vectors

Columns (2, 0) aur (3, -5) lo, gain 1. Pehla (1, 0) deta hai. Doosre ka us direction mein hissa 3 hai; bachta hai (0, -5), isliye direction (0, -1) hai. (3, -5) ke saath uska dot product 5 hai, jo positive hai, isliye wo aisa hi rehta hai.

**Kyun ye example?** Library yahan (0, 1) de sakti hai. Wo bhi right angle par hai, par dot product -5 hota.

### Brute force

Pehli directions ko Python loops mein ek ek karke hatao. Jawab sahi hai, par 200 by 150 numbers par ye laakhon chhote steps hain.

### Optimal

Lamba matrix Q guna R likha ja sakta hai, jahan Q ke columns orthonormal hain aur R upper triangle hai. R ke diagonal ka number theek nayi direction aur uske raw vector ka dot product hai. Isliye wahan negative number ka matlab hai ki direction palatni hai. Chaude matrix ke liye uske transpose par yahi karo aur result wapas palat do.

## Code likho

Input padho, `turn_only` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k^2 · max(m, n)) hai aur extra space O(m · n) hai.

Aam galti: Sirf ye dekhna ki columns right angle par hain. Palti hui direction aur sabse paas wala aisa matrix dono ye jaanch paas kar lete hain, phir bhi wo doosre weights hain.

**Right angle length bachate hain, diagonal ke signs jawab ko ek hi rakhte hain.**
