## Samasya

**Har sawaal ke liye n minute ke wo routes gino jo server t par khatam hote hain.**

```text
Input   Output
3 2 3   1
011     2
100     2
001
100
101
010
2 3
4 1
5 1
```

Pehle sample me har minute do tables me se agli table aati hai. Server-wise ginti minute 1 ke baad (0,1,1) aur minute 2 ke baad (1,1,1) hai.

## Samasya samjho

- Ek minute ginti `v` ko `v · T` banata hai, jahan `T` us minute ki table hai.
- Matrices commute nahi karti, isliye tables rota ke kram me guna hoti hain.
- `n` 10^18 tak hai, isliye ek-ek minute chalna mumkin nahi.

> **Note:** Rota product har round me wahi matrix hai, aur ek hi matrix ki powers aapas me kisi bhi kram me lag sakti hain.

## Hal tak pahuncho

### Example 1: 3 tables ka rota aur 8 minute

8 = 2 · 3 + 2. Tables 1, 2, 3 ka product do baar lagao, phir table 1, phir table 2. Bachi hui tables pehli do hain, aakhri do nahi.

**Kyun ye example?** Isse dikhta hai ki bache minute kahan baithte hain.

### Brute force

Har sawaal me ginti ek-ek minute aage badhao. n 10^18 ke paas ho to ye kabhi khatam nahi hota.

### Optimal

Har r ke liye pehli r tables ka product rakho. Aakhri wala poora rota P hai. P ko 2^59 tak square karo. Sawaal me server 1 ke vector se shuru karo, use `n // L` ke bits wali powers se, phir pehli `n % L` tables se guzaro. Vector guna matrix sirf m² ka kaam hai.

## Code likho

Input padho, `callRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:video-call-hops-on-server-rota-run]]

Time complexity O((L + 60) · m³ + q · 60 · m²) hai aur extra space O((L + 60) · m²) hai.

Aam galti: bache minute pehle laga dena, ya `n` ko 32 bit ya JavaScript Number me rakhna.

**Dohraane wala rule har period me ek fixed matrix ban jaata hai.**
