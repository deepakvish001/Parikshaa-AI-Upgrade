## Samasya

**`n` minute ki wo walks gino jinme `m` ke kisi multiple par koi raasta beech me na ho.**

```text
Input     Output
1 2 5 3   6
1 1 1
1 1 2
```

Pehle 3 minute 3 tareekon se aur agle 2 minute 2 tareekon se bharte hain.

## Samasya samjho

- Raaste 1 se 5 minute lete hain, to time maayne rakhta hai, raaston ki ginti nahi.
- Ghanti aisa raasta mana karti hai jo ghanti se pehle shuru ho aur baad me khatam.
- `n` aur `m` dono 10^18 ho sakte hain.

> **Note:** Ghanti sair ko `m` minute ke alag-alag tukdon me kaatti hai, har ek kyari se kyari tak.

## Hal tak pahuncho

### Example 1: ek kyari, do loops

1 aur 2 minute ke loops, `m = 2` aur `n = 4` ho to har period me 2 tareeke hain: do chhote loop ya ek lamba. Kul 4, jabki ghanti ke bina 5 hote.

**Kyun ye example?** Isse saaf dikhta hai ki ghanti kaun si sair hatati hai.

### Brute force

Minute-minute pahunchne ki ginti karo aur ghanti paar karne wale raaste chhodo. Cost `n` guna raaston ki ginti hai.

### Optimal

`w` minute ke raaste ko ek choice aur `w - 1` majboori wale kadam me todo, states (kyari, bache minute) ke saath. Ye matrix `B` size `5k` ki hai. Period kyari se shuru aur kyari par khatam wali walks `B^m` ke kyari-se-kyari block me milti hain: jo abhi raaste ke beech me hai wo phenk diya jaata hai. Wahi chhota block ek period hai. Use `n` divided by `m` ki power do. Bache minute aakhri ghanti ke baad aate hain, to right side se `B^(n mod m)` ka block guna karo.

## Code likho

Input padho, `bellWalks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-walks-between-temple-be-run]]

Time complexity O((5k)³ · log(m + n) + k³ · log n) hai aur extra space O((5k)²) hai.

Aam galti: seedha `B^n` lena, jisse raasta ghanti paar kar leta hai, ya bacha hissa pehle guna karna.

**Saaf kaat chahiye to matrix ko saaf states tak chhota karo aur phir power lo.**
