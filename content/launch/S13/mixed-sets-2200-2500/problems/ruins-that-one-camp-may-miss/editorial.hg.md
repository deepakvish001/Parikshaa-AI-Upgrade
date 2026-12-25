## Samasya

**Har raat wo khandhar gino jahan zyada se zyada ek camp madad nahi kar sakta.**

```text
Input           Output
8 2             4
1 2             3
2 3
3 4
4 5
3 6
6 7
7 8
3 1 2 3 1 6 2
3 2 2 5 2 8 3
```

Raat 1 par 3 me se kam se kam 2 camps khandhar 2, 3, 4 aur 6 par madad karte hain. Raat 2 par 3, 4 aur 6 par.

## Samasya samjho

- Har camp ki apni pahunch hai.
- Ek hi camp ho to saare khandhar safe hain.
- Saare `k` ka sum chhota hai, isliye ek raat ka kaam `k` par ho sakta hai, `n` par nahi.

> **Note:** Har surang ke beech me ek node rakhne se saari dooriyan double ho jaati hain, aur jo bhi centre chahiye wo ek node hota hai.

## Hal tak pahuncho

### Example 1: ek line par do camps

Line 1-2-3-4 lo, camp 1 ki pahunch 2 aur camp 4 ki pahunch 2. Camp 1 khandhar 1, 2, 3 par madad karta hai aur camp 4 khandhar 2, 3, 4 par. Common hissa 2 aur 3 hai: surang 2-3 ke beech se aadhi surang ke andar ki har cheez. Ek camp chhodne se 3 + 3 milta hai, aur common hissa do baar gina gaya, to 3 + 3 - 2 = 4 khandhar safe hain.

**Kyun ye example?** Common hisse ka centre surang ke andar hai.

### Brute force

Har camp se search karo. Badi pahunch wale 30000 camps karib 900 million khandhar chhoote hain.

### Optimal

Do camps lo jinki doori `d` hai aur pahunch `r` aur `s`. Agar `d > r + s` hai, to kuch common nahi. Agar ek neighbourhood doosre ke andar hai, to chhota wala jawab hai. Warna common hissa us point se `(r + s - d) / 2` ke andar ki har cheez hai jo pehle camp se `(d + r - s) / 2` door hai. Isliye camps ka koi bhi group ek centre aur ek pahunch ban jaata hai. Inhe left se aur right se banao, aur har chhode hue camp ke around jodo. Jis khandhar par saare `k` camps hain wo `k` baar aata hai, isliye sabke common hisse ko `k - 1` baar ghatao. Centroid decomposition kisi bhi node se kisi bhi doori ke andar ke khandhar O(log n) me ginta hai.

## Code likho

Input padho, `safeRuins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ruins-that-one-camp-may-miss-run]]

Time complexity O((n + sum of k) log n) hai aur extra space O(n log n) hai.

Aam galti: centre ko kisi khandhar par round karna, ya jab do neighbourhoods nahi milte tab bhi ek common khandhar rakhna.

**Jab koi shape intersection ke baad bhi waisi hi rehti hai, to prefixes aur suffixes se kisi bhi ek ko chhod sakte ho.**
