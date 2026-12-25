## Samasya

**Kisi bhi item type aur condition ke liye ek aisi search kaise likhein jo hit ke baad aage chal sake?**

```text
Input       Output
5 3 3       3 1 4 8
4 7 4 4 9   2 1 3 4
pune 10     0
agra 3
pune 8
T 4
W 8
S goa
```

Sample 1 token 4 poochhta hai, jo teen baar hai, isliye positions ka sum 8 hai. Weight wala sawaal parcels 1 aur 3 pakadta hai, aur goa ke liye kuch nahi milta.

## Samasya samjho

- Dono racks ka `size` alag hai, isliye kadam usi se lene hain.
- `from` 0 se ginta hai, jabki output 1 se.
- `main` tumhara function hits ki ginti se ek baar zyada call karta hai.

> **Note:** function khud item ke andar kabhi nahi dekhta; ye kaam `fits` karta hai.

## Hal tak pahuncho

### Example 1: even numbers dhoondhna

3 8 5 6 lo aur aisa `fits` jo even numbers ko haan kahe. `from` 0 ke saath call: loop 3 dekhta hai, phir 8, aur 8 ka address lautata hai. Caller us address se position 1 nikalta hai aur `from` 2 ke saath call karta hai: loop 5 dekhta hai, phir 6. Agli call mein `from` 4 hai, jo `n` ke barabar hai, to loop chalta hi nahi aur `NULL` aata hai.

**Kyun ye example?** teen calls mein har item sirf ek baar dekha gaya.

### Brute force

Har call par pehle item se scan karo aur hit tabhi maano jab wo `from` ya uske baad ho. Jawab sahi aate hain, par 50000 barabar tokens par ek sawaal ki calls ek arab se zyada items dekhti hain.

### Optimal

`base` ko `const unsigned char *` banao. Loop `from` se shuru karo, `fits` ko address `p + i * size` do, aur pehli haan par wahi address lautao. Loop ke baad `NULL` lautao. Phir ek sawaal apne rack par ek hi chakkar lagata hai.

## Code likho

Input padho, `findFrom` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * (n + m)) hai aur extra space O(1) hai.

Aam galti: `from + 1` se shuru karna kyunki wo agla item lagta hai; caller ek pehle hi jod chuka hai.

**Caller ko batane do ki kahan se shuru karna hai, aur ek hi raasta do baar mat chalo.**
