## Samasya

**Har nishaan ke liye nikalo ki wo baaki saare nishaanon ke fit se kitna door hai, aur wo fits banaye bina.**

```text
Input   Output
1       -3.000000
3 1     -1.500000
1 1     4.500000
1 2
1 6
```

1, 2, 6 ka mean 3 hai, isliye saade miss -2, -1, 3 hain. Har nishaan ka hissa ek tihaai hai, aur 2/3 se divide karne par -3, -1.5, 4.5 milta hai.

## Samasya samjho

- Nishaan ka hissa `h` 0 aur 1 ke beech hota hai.
- Saare hisse milkar `n` hote hain, weights ki ginti.
- Baaki se door wale nishaan ka hissa bada hota hai aur wo apna miss chhupa leta hai.

> **Note:** Isliye saada miss achha alarm nahi hai: sabse ajeeb nishaan fit ko itna paas kheench sakta hai ki uska miss chhota dikhe.

## Hal tak pahuncho

### Example 1: teen nishaanon ki line

Nishaan 0, 1, 2 par hain, heights 0, 0, 3. Line -0.5 + 1.5x hai, aur misses 0.5, -1, 0.5. Hisse 5/6, 1/3, 5/6 hain. 1/6, 2/3, 1/6 se divide karne par 3, -1.5, 3 milta hai.

**Kyun ye example?** Kinaare wale nishaanon ke miss chhote hain par left-out errors bade.

### Brute force

Har nishaan ke bina dobara fit karo. 15000 nishaanon par ye 15000 fits hain, har ek 15000 rows par, bahut dheema.

### Optimal

Nishaan i ki height ko left-out andaaze g par le jao. Tab left-out weights hi saare nishaanon ke liye sabse achhe hain, isliye wahan andaaza g hai. Heights ka asar andaazon par seedha hota hai, isliye asli height par andaaza g + h(y - g) hai. Yaani saada miss (1 - h)(y - g) hai. Ek QR se Q lo: hisse Q ke squares ke row sums hain, aur andaaze Q guna (palta hua Q guna y).

## Code likho

Input padho, `left_out_errors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n^2) hai aur extra space O(m · n) hai.

Aam galti: Sirf diagonal padhne ke liye poori m by m table banana.

**Ek hi fit jaanta hai ki har nishaan ne apni kitni madad ki; wo madad wapas le lo.**
