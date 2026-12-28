## Samasya

**Do diye gaye codes ke beech barabar doori ke codes decode karo, ek baar line par aur ek baar arc par.**

```text
Input         Output
1             0.73105858 0.73105858
1 2 1 3       0.73105858 0.80442968
1.000 0.000   0.73105858 0.73105858
0.000 1.000
1.000
1.000
0.000
```

Dono codes right angle par hain aur unki lambai 1 hai. Aadhe raaste par arc wale code ki lambai ab bhi 1 hai, jabki seedha code 0.7071 tak sikud gaya hai.

## Samasya samjho

- `A` aur `B` ki har row mein ek code hai, aur har pair apne liye tay karta hai ki arc chalega ya nahi.
- Angle sirf dishaon se aata hai, par sair codes ko unki asli lambai ke saath milati hai.
- `m` points ki ginti hai, isliye do time ke beech ka gap `1 / (m - 1)` hai.

> **Note:** Bahut saare numbers wale Gaussian se nikle codes ki lambai lagbhag barabar hoti hai. Seedhi sair us khol se bahar chali jaati hai aur decoder ne aise codes kam hi dekhe hote hain.

## Hal tak pahuncho

### Example 1: lakdi ke do block

Time 0.5 par a = (2, 0) aur b = (0, 1) lo. Angle right angle hai, isliye dono weights 0.7071 hain. Arc wala code (1.4142, 0.7071) hai, aur seedha code (1, 0.5).

**Kyun ye example?** Lambaiyan alag hain, isliye dikhta hai ki arc badi lambai se chhoti lambai tak bhi aaram se jaata hai.

### Brute force

Har pair, time aur pixel ke liye loop mein `k` products jodo. Ye sahi hai, par dheema Python wo kaam karta hai jo ek matrix product ek saath kar deta hai.

### Optimal

Har sair `p * a + q * b` hai. Weights ko shape `(n, m)` ki tables mein rakho. Shuru mein har jagah seedhe weights do. Cosines nikalo, jahan lambai zero ho wahan 1 se divide karo, aur kaam aane wale pairs par nishaan lagao. Sirf unki rows ko sine wale weights milte hain. Broadcasting shape `(n, m, k)` ke codes banata hai, aur `W` se product shape `(n, m, d)` ke pixels deta hai.

## Code likho

Input padho, `walk_prints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n m k d) hai aur extra space O(n m d) hai.

Aam galti: Sirf 1 ke paas wale cosine ko jaanchna. Ulte codes ka sine bhi 0 ke paas hota hai, aur division phat jaata hai.

**Arc lambai ko sahi rakhta hai, aur fallback division ko sahi rakhta hai.**
