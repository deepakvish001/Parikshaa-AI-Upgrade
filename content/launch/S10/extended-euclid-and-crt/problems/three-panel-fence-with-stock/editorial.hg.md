## Samasya

**Teeno stock ke andar side ko theek-theek dhakne ke tareeke gino.**

```text
Input               Output
1                   5
12 2 3 5 10 10 10
```

Lambe panels ki har ginti ke liye do chhote kism ko bacha hua dhakna hai: 12, phir 7, phir 2 cm.

## Samasya samjho

- `x`, `y`, `z` batate hain ki har kism ke kitne panel lage.
- `X`, `Y`, `Z` stock hain.
- Side par panels ka order matter nahi karta.

> **Note:** Saare cases me `Z` ka jod sirf 10^5 hai, par `X` 10^9 ho sakta hai.

## Hal tak pahuncho

### Example 1: ek fixed z

Maano 29 cm bache hain, panel 3 aur 5 cm ke hain, aur 5 cm ke zyada se zyada 4 aur 3 cm ke 8 panel hain. 5 cm ka stock 20 tak hi dhakta hai, to 3x kam se kam 9 ho: x kam se kam 3. Saath hi x zyada se zyada 8. `3x ≡ 29 (mod 5)` se x = 3 mod 5, to x = 3 ya 8. Do tareeke.

**Kyun ye example?** Dono stock ek hi number par limits ban jaate hain.

### Brute force

Har z aur har x try karo. Ye 10^14 steps tak hai.

### Optimal

`z` par loop lagao. Bacha hua `r = n - c·z`, `g = gcd(a, b)` se divide hona chahiye; teeno ko `g` se divide karke `r'`, `a'`, `b'` lo. Ab `y = (r' - a'·x) / b'` hai. `y ≤ Y` ka matlab `x ≥ ceil((r' - b'·Y) / a')`, aur `y ≥ 0` ka matlab `x ≤ r' / a'`. Is range ko `0..X` se kaato. Valid `x`, `b'` ke modulo me ek hi remainder hain, jo `a'` ke inverse se milta hai, aur wo inverse har `z` ke liye same hai. Ek division se unhe gino.

## Code likho

Input padho, `fenceWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-panel-fence-with-stock-run]]

Time complexity O(Z + log) per case hai aur extra space O(1) hai.

Aam galti: ye bhool jaana ki `b` panels ka stock `x` ko neeche se bhi limit karta hai.

**Chhote variable par loop lagao aur baaki do ko hisaab se gino.**
