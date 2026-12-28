## Samasya

**Calls ek tikau average rate se aati hain to theek k aur zyada se zyada k calls ka chance do.**

```text
Input     Output
1         0.367879 0.367879
2 0.5 2   0.183940 0.919699
0 2
```

Average 2 x 0.5 = 1 hai. Koi call nahi ka chance e^-1 hai, aur zyada se zyada do calls ka 0.367879 + 0.367879 + 0.183940 = 0.919699, rounding ke baad.

## Samasya samjho

- Rate ek ghante ka hai. Average dekhe gaye samay ke saath badhta hai.
- "Zyada se zyada k" mein khud k shaamil hai.
- Kahani mein `k` ki koi upari seema nahi: 100 calls ho sakti hain, bas chance bahut kam hai.

> **Note:** Ye Poisson distribution hai. Iska variance iske mean ke barabar hota hai, isliye average 100 calls ho to ek din aam taur par usse lagbhag 10 ke andar rehta hai.

## Hal tak pahuncho

### Example 1: average 2

e^-2 = 0.1353. Koi call nahi: 0.1353. Ek: 2 x 0.1353 = 0.2707. Do: 4 / 2 x 0.1353 = 0.2707. Zyada se zyada do: 0.6767.

**Kyun ye example?** Yahan ek aur do calls barabar sambhav hain, kyunki j - 1 se j par jaane mein 2 / j se guna hota hai.

### Brute force

Sabse sambhav ginti ko weight 1 do, ratios se padosi nikaalo, aur jod se divide karo. Ye sahi hai, par average 10000 par loops lambe hain.

### Optimal

Har chance j log(mu) - mu - log(j!) ka exponential hai. Logs ka running sum sabse badi poochi ginti tak saare log factorials de deta hai. Bade numbers ka jod ant mein chhota hota hai, isliye uska exponential safe hai. Doosra running sum "zyada se zyada" deta hai.

## Code likho

Input padho, `call_chances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K + m), K the largest count asked hai aur extra space O(K) hai.

Aam galti: e^-mu se shuru karke upar guna karte jaana. Average lagbhag 745 se upar ho to ye shuruaat float mein theek 0 hai, aur sab kuch 0 hi rehta hai.

**Rate ko samay se guna karo, logs jodo, aur exponential sabse aakhir mein lo.**
