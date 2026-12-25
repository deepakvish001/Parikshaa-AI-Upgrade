## Samasya

**r baar likhe digits block ka mod m remainder batao.**

```text
Input   Output
27      6
13 7
```

Block 27 mod 7 me 6 chhodta hai aur `10^2`, 2 chhodta hai. 13 = `8 + 4 + 1`, to jawab in teen groups ko jodkar banta hai aur 6 aata hai.

## Samasya samjho

- Tag `r` baar likha text hai, block ko `r` se guna nahi.
- Tag me `10^23` digits tak ho sakti hain, to use banaya hi nahi ja sakta.
- Block ke leading zeros bhi tag ka hissa hain.

> **Note:** `A` ke baad `B` ki digits likhne par `A · 10^len + B` banta hai, jahan `len`, `B` ki digits ki ginti hai. `10^len mod m` ko hum `B` ka shift kehte hain.

## Hal tak pahuncho

### Example 1: ek digit, paanch copies

Block 3, 5 copies aur `m = 7` lo. Ek copy 3 hai, do copies 33, chaar copies 3333. Paanch copies 3333 ke baad 3, yaani 33333. Har step par bas do remainders chahiye.

**Kyun ye example?** 5 = `4 + 1` hai, to dikhta hai ki copies bits se kaise jama hoti hain.

### Brute force

Tag banao aur divide karo. `r = 10^18` par wo kisi memory me nahi aata. Ek ek copy jodne me bhi `10^18` steps lagte hain.

### Optimal

Block ek baar padhkar uska remainder aur shift nikaalo. Kisi text ka joda (value, shift) doosre se jud sakta hai: `value = a · shiftB + b` aur `shift = shiftA · shiftB`, sab mod `m`. Jode ko khud se jodne par copies double hoti hain. `r` ke bits par chalo: bit 1 ho to current group jawab me jodo, phir group double karo. Karib 60 round kaafi hain. Saare products `10^18` ke aas paas rehte hain, to 64 bit chalta hai.

## Code likho

Input padho, `binNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-seed-tag-repeated-block-run]]

Time complexity O(length + log r) hai aur extra space O(1) hai.

Aam galti: geometric series ka formula modular inverse ke saath lagana. `m` prime na ho to wo toot jaata hai.

**Hisse jodo, phir double karo: repeat text ko bas log r steps chahiye.**
