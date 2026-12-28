## Samasya

**Har gaon ke liye nikaalo ki laal card ke baad aur safed card ke baad insaan ke beemar hone ka chance kitna hai.**

```text
Input                     Output
1                         0.153846 0.001062
2                         0.800000 0.200000
0.01000 0.90000 0.05000
0.50000 0.80000 0.20000
```

Gaon 1 mein 100 mein se sirf 1 beemar hai. Laal card gaon ke 0.009 beemar hisse aur 0.0495 healthy hisse se aate hain, isliye laal card par beemar hone ka chance 0.153846 hai.

## Samasya samjho

- `hit` beemar logon ke baare mein hai aur `alarm` healthy logon ke; dono ka sum 1 hona zaroori nahi.
- Dono jawab alag logon ke baare mein hain, isliye unka sum bhi 1 hona zaroori nahi.
- Jis rang ka kul chance 0 ho, use `-1` milta hai.

> **Note:** 0.15 aane se card bekaar nahi ho jaata. Chance 0.01 se 0.15 ho gaya, pandrah guna.

## Hal tak pahuncho

### Example 1: 1,000 logon ka gaon

20 log beemar hain, `hit` 0.9 hai aur `alarm` 0.1. Laal card: 18 beemar aur 980 healthy mein se 98, kul 116. Laal ke baad chance 18/116 = 0.155 hai. Safed card: 2 beemar aur 882 healthy, isliye 2/884 = 0.002.

**Kyun ye example?** Logon ko ginne se dikhta hai ki chhota number kahan se aaya: 98 galat alarm ke neeche 18 sahi dab jaate hain.

### Brute force

Gaon ek ek karke lo aur chaar tarah ke log gino: beemar ya healthy, laal ya safed. Har rang ke andar divide karo.

### Optimal

Wahi chaar product poore arrays par. Ek rang ke liye beemar hissa `ill` guna beemaron mein us rang ka chance hai, aur total mein `1 - ill` guna healthy logon mein us rang ka chance judta hai. Yahi Bayes ka rule hai. `-1` ke array se shuru karo aur sirf wahan divide karo jahan total 0 se upar ho.

## Code likho

Input padho, `after_card` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `hit` ko hi jawab samajh lena. "Beemar ho to laal" 0.9 hai, par "laal ho to beemar" usse bahut kam ho sakta hai.

**Laal card par bharosa karne se pehle poochho ki kitne healthy logon ka card bhi laal hota hai.**
