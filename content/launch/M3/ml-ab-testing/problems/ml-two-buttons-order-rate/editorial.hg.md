## Samasya

**Batao ki agar button ka rang kuch nahi badalta, to order ke do hisson ka farq kitna ajeeb hai.**

```text
Input           Output
2               2.309401077 0.020921335
40 200 60 200   -2.365249584 0.018017924
18 60 4 40
```

Hisse 0.2 aur 0.3 hain, common rate 0.25 aur standard error 0.0433 hai. 0.1 ka farq aise 2.31 kadam hai, aur kismat itna door 2.1 percent baar jaati hai.

## Samasya samjho

- `z` B minus A hai, isliye uska sign zyada orders wala group batata hai.
- Common rate logon ka hissa hai, do hisson ka mean nahi.
- `se` 0 ho to dono groups ek jaise hain, isliye kuch bhi ajeeb nahi.

> **Note:** Bell curve tabhi achhi tasveer hai jab har group mein order karne wale aur na karne wale dono theek thaak hon. Paanch logon par ye mota andaza hai.

## Hal tak pahuncho

### Example 1: menu ki do photo

Photo A: 50 mein se 5 ne order kiya. Photo B: 50 mein se 15 ne. Common rate 20 / 100 = 0.2 hai. Standard error 0.16 guna 0.04 ka root hai, yaani 0.08. Farq 0.2 hai, isliye z = 2.5.

**Kyun ye example?** Numbers gol hain, isliye har kadam haath se jaanch sakte ho aur dikhta hai ki common rate kahan aata hai.

### Brute force

Formula har case mein thode se steps leta hai, isliye tez karne ko kuch nahi. Brute fractions hatakar whole numbers se kaam karta hai, usi z tak ka doosra raasta.

### Optimal

Maan lo farq nahi hai. Tab dono groups ek hi bheed hain jo kismat se banti: unhe milakar rate ka andaza lo, aur itne bade do hisson ke farq ka standard error nikalo. Rate 0 ya 1 ho to ruk jao. Warna farq ko usse divide karo aur dono tails padho.

## Code likho

Input padho, `compare_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) a case hai aur extra space O(1) hai.

Aam galti: Do hisson ka mean lena. 9000 mein 900 aur 60 mein 30 ho to mean 0.3 hai, par bheed ka rate sirf 0.103 hai.

**P-value bina farq wali duniya mein rehti hai, isliye failaav bhi usi duniya se aana chahiye.**
