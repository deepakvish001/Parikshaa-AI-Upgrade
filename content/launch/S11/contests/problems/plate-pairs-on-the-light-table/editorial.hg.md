## Samasya

**Batao plate game kaun jeetta hai aur kitni plates bachti hain.**

```text
Input     Output
abbcdde   Kabir 3
```

`abbcdde` me hatne layak do pairs `bb` aur `dd` hain. Tara jo bhi chune, dono hatte hain, to theek do chaalein hoti hain aur Kabir jeetta hai.

## Samasya samjho

- Har chaal us waqt aas paas rakhi do barabar plates hataati hai.
- Ek pair hatne se do nayi barabar plates saath aa sakti hain.
- Bachi plates length me se chaalon ka double ghata kar milti hain.

> **Note:** Game dekhne me search wala lagta hai, par isme koi choice kabhi matter nahi karti.

## Hal tak pahuncho

### Example 1: ek nested line

`cabbacd` lo. `c`, `a`, `b` padho. Agla `b` pichhle `b` ko cancel karta hai, phir `a` wale `a` ko, phir `c` wale `c` ko. Sirf `d` bachta hai, teen chaalon ke baad, to Tara jeetti hai.

**Kyun ye example?** Yahan har removal agla pair banata hai, isliye bina stack wala ek pass do chaalein chhod dega.

### Brute force

Chaalon ka har kram search karo aur jeetne wali lines mark karo. Lines exponentially badhti hain, to ye sirf darjan bhar plates tak chalta hai.

### Optimal

Har letter ko aisa switch samjho jo khud ko ulta kar deta hai: do barabar padosi cancel ho jaate hain. Kaise bhi cancel karo, poori tarah ghati hui line hamesha same hoti hai. Isliye har game ki lambai same hai, `(n - left) / 2`. Ghati hui line stack se banao: naya letter top ke barabar ho to pop karo aur ek chaal gino, warna push karo. Tara tabhi jeetti hai jab ginti odd ho.

## Code likho

Input padho, `plateGame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:plate-pairs-on-the-light-table-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf original line ke padosi pair karna aur gap se banne wale pairs bhool jaana.

**Jab chaalon ka har kram ek hi jagah khatam ho, to game sirf parity ka sawal hai.**
