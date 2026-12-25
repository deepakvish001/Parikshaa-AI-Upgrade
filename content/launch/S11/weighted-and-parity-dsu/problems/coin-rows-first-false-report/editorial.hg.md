## Samasya

**Pehli aisi report tak sawaalon ke jawab do jo sach nahi ho sakti, aur us report ka number batao.**

```text
Input        Output
6 8          10
1 1 4 3 10   ?
2 2 5        12
2 1 2        7
1 1 2 2 1
2 1 6
1 5 6 1 1
1 4 6 1 3
2 1 2
```

Line 1 coins 4, 5, 6 ko coins 1, 2, 3 se 10 upar rakhti hai. Line 4 1 ke steps jodti hai, to coins 4 aur 6 me 2 ka difference hai. Line 7 3 kehti hai, isliye false hai.

## Samasya samjho

- Ek report `len` alag facts hai, sab me wahi `d`.
- False report ko bas ek place par fail hona kaafi hai.
- Padhna pehli false report par ruk jaata hai, isliye uske adhoore joins se nuksaan nahi.

> **Note:** Places 1 aur 2 wale lambe `len` ke overlapping tukde ek arithmetic progression batate hain.

## Hal tak pahuncho

### Example 1: chaar chaar ke do tukde

Report kehti hai places 5 se 8, places 1 se 4 se 2 bhaari hain. Length 4 ke blocks 1 aur 5 jodo. Ye naya hai, to length 2 ke blocks 1 aur 5, aur 3 aur 7 jodo. Wo bhi naye hain, to single coins 1 aur 5, 2 aur 6, 3 aur 7, 4 aur 8 jodo. Wahi report dobara aaye to top block par hi ruk jaati hai.

**Kyun ye example?** Isse pehla kharcha bhi dikhta hai aur ye bhi ki dohraana muft kyun hai.

### Brute force

Coin by coin jodo. Lambe tukdon par ye 25000 guna 50000, yaani billion se zyada steps hain.

### Optimal

Layer `k` me length `2^k` ke blocks par difference union-find hai, jinka naam unki pehli place hai. Length `len` wali report sabse badi power of two ke do blocks se cover hoti hai, jo overlap kar sakte hain. Layer `k` me blocks jodne ke liye dono roots nikaalo. Barabar hon to difference `d` hona chahiye, aur neeche sab pehle se pata hai. Warna jodo aur layer `k - 1` me left halves aur right halves ke liye dohrao. Har layer me zyada se zyada `n - 1` asli joins hain, to kul kaam lagbhag `n log n` finds hai. Sawaal layer 0 se hote hain.

## Code likho

Input padho, `blockReports` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coin-rows-first-false-report-run]]

Time complexity O((n log n + q) · log n) hai aur extra space O(n log n) hai.

Aam galti: Block ko sirf top layer par record karna, jisse single coins ko kabhi pata hi nahi chalta.

**Bade blocks jodo, aur link ko neeche tabhi bhejo jab wo pehli baar naya ho.**
