## Samasya

**Har hub ke liye batao ki ek lane ki limit hatane par use zyada se zyada kitna cargo milta hai.**

```text
Input     Output
4         12 15 15 15
1 5 7 2
1 2 3
2 3 4
2 4 20
```

Hub 1 ke liye lane 1–2 peeche ke 11 crates me se sirf 3 laati hai, aur use chauda karne par 1 + 11 = 12 milte hain.

## Samasya samjho

- Lane hub ki taraf `min(waiting, c)` crates deti hai.
- Gehri lane chaudi karne ka faayda utna hi hai jitni upar ki lanes me jagah bachi ho.
- Har hub apni lane chunta hai, to `n` alag jawab hain.

> **Note:** Lane pehle se bhari ho to neeche ka koi faayda usme se nahi nikalta. Sirf wahi lane chaudi karna kaam aata hai.

## Hal tak pahuncho

### Example 1: teen ki chain

Crates 1, 2, 10, lane 1–2 ki chaudai 9 aur 2–3 ki 4, hub 1. Airport 3 4 bhejta hai aur 6 rakhta hai. Airport 2 6 bhejta hai, to hub par 7. 2–3 chaudi karne par airport 2 ke paas 12 crates hote hain, lekin sirf 9 aage jaate hain, to hub ko 10. 1–2 chaudi karne se kuch nahi badalta.

**Kyun ye example?** Gehri lane jeetti hai, aur upar wali lane uske faayde ka ek hissa kaat deti hai.

### Brute force

Har hub aur har chaudi lane ke liye tree chalo. Kharch `n³`.

### Optimal

Tree ko airport 1 par root karo. Kisi lane ke liye `w` uske peeche ruke crates aur `b` peeche ki koi lane chaudi karke `w` me aane wala sabse bada extra maano. Is lane se faayda `w − c` hai agar `w > c` (yahi lane chaudi karo, kyunki neeche ka faayda band hai), warna `min(b, c − w)`. Neeche se upar ek pass children ke `w` aur `b` deta hai. Phir root neeche khiskao: child `v` ke parent wali taraf `w` parent ka total minus `v` ka bheja hua hai, aur `b` parent ki `v` ke alawa sabse achhi branch hai, isliye do best rakho. Hub ka jawab uska total plus uska best faayda hai.

## Code likho

Input padho, `bestArrivals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:widen-one-cargo-lane-for-every-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: neeche ka faayda bachi jagah tak kaate bina upar bhej dena.

**Maximum wali rerooting me do best children rakho taaki ek ko chhoda ja sake.**
