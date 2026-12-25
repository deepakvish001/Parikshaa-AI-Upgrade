## Samasya

**Har sawaal ke liye wo khuli tunnels gino jo do caves ke beech ke har route par aati hain.**

```text
Input   Output
6 4 8   1
1 2     2
2 3     3
3 1     1
3 4     -1
3 1 4
2 1
3 1 2
1 4 5
3 2 5
1 5 3
3 2 5
3 1 6
```

Pehle 1, 2, 3 ring hai, to sirf 3-4 gini jaati hai. Baad me ring khul jaati hai aur routes 2 aur 3 tunnels ki chains hain, jab tak 5-3 nayi ring na banaye. Cave 6 kabhi nahi judta.

## Samasya samjho

- Ring wali tunnel se hamesha bacha ja sakta hai; route ki kisi aur tunnel se nahi.
- Wahi do caves jodne wali do tunnels bhi ek ring hain.
- Route na ho to `-1`; wahi cave ho to `0`.

> **Note:** Tunnels band hoti hain, isliye chipki rings phir khul sakti hain. Isi liye time ko aadha karte hain.

## Hal tak pahuncho

### Example 1: do zaroori caves wala ek hissa

Tikne wali tunnels 1-2, 2-3, 3-1, 3-4, 4-5, 5-6 aur 4-7 hain. Sirf caves 1 aur 6 ke naam aate hain. Ring 1, 2, 3 ek jagah ban jaati hai. Cave 7 dead end hai aur kat jaata hai. Caves 4 aur 5 chain par hain, to length 3 ki ek lambi tunnel bachti hai.

**Kyun ye example?** Chhota karne ke teeno tareeke lagte hain, aur 7 tunnels ki 1 ban jaati hai.

### Brute force

Har sawaal ke liye poore map par ek walk: 7500 sawaal guna 100000 caves aur tunnels, yaani karib 7.5 · 10^8 slow steps.

### Optimal

Events ka ek hissa lo. Jo tunnels poore hisse me khuli hain wo map banati hain. Spanning forest banao, aur baaki har tunnel union-find se apni ring chipka de. Zaroori jagah aur unke beech ke forks rakho. Chain length wali ek tunnel ban jaati hai. `k` zaroori jagahon ke saath zyada se zyada `2k` bachti hain. Is map ke saath dono halves me jao. Ek akele sawaal par kul length hi jawab hai.

## Code likho

Input padho, `weakTunnels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tunnels-no-team-can-avoid-run]]

Time complexity O(n + m + q log q), times a very slow factor of the union-find hai aur extra space O(n + m + q) hai.

Aam galti: fork ko isliye hata dena ki koi event uska naam nahi leta.

**Time baantne se pehle graph ko utna chhota karo jitna uske events dekh sakte hain.**
