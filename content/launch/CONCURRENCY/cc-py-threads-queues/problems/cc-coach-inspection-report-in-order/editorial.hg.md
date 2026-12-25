## Samasya

**Kai checks ek saath karke report train ke order mein kaise likhte hain?**

```text
Input      Output
3 2        11 ok
11 100 1   12 repair
12 700 2   13 ok
13 200 3
```

Do inspectors coach 11 aur 12 se shuru karte hain. Coach 11 khatam hota hai to 13 shuru hota hai. Jo bhi pehle khatam ho, report mein 11, 12, 13 hi aate hain.

## Samasya samjho

- `minutes` sirf ye tay karta hai ki kaunsa check pehle khatam hoga.
- Jam coach ko bhi apni line milti hai.
- Ek number wali do entries report ke liye do coaches hain.

> **Note:** ek error baaki lines ko nahi rok sakta.

## Hal tak pahuncho

### Example 1: dheema pehla coach

Do inspectors, coaches A (dheema), B aur C (tez). B pehle khatam hota hai aur C shuru. Phir C, aakhir mein A. Futures A, B, C ke order mein bane the, to us order mein padhne par pehle A ka wait hota hai aur phir B aur C taiyar milte hain.

**Kyun ye example?** padhne ka order tumhara hai, chahe khatam hone ka order na ho.

### Brute force

Coaches ek ek karke check karo aur har line jodo. Order apne aap sahi hai, par sirf ek inspector kaam karta hai, aur yahan program atak jaata hai kyunki use `k` checks ek saath chahiye.

### Optimal

`ThreadPoolExecutor(max_workers=k)` zyada se zyada `k` calls chalata hai. `pool.map(f, coaches)` sab submit karta hai aur results arguments ke order mein deta hai. Exception `map` se apni jagah par nikalta hai aur loop khatam kar deta hai, isliye `ValueError` us function ke andar pakdo jo pool chalata hai aur wahin se `jammed` line do.

## Code likho

Input padho, `inspect_all` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `as_completed` se jodna, jo tab tak pass hota hai jab coaches sanyog se order mein khatam hon.

**Jagah ke hisaab se rakhe results kabhi ulat pulat nahi hote.**
