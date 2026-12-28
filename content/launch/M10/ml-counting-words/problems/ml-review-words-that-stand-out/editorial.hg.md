## Samasya

**Wo `k` words dhoondho jinka ek dukaan ka share baaki sab dukaanon ke share ke mukable sabse bada hai.**

```text
Input         Output
1             2 3 1.386294 0 0.916291
3 4 0 1 2 1
4 1 0 3
1 2 1 0
0 2 2 0
```

Word 0 is dukaan ka sabse aam word hai, par word 3 baaki jagah kabhi nahi aata, isliye uska score ln(4), ln(2.5) se bada hai.

## Samasya samjho

- Score 0 matlab yahan aur baaki jagah share barabar; 0 se neeche matlab word yahan kam hai.
- Shares compare hote hain, counts nahi, isliye chhoti aur badi dukaan saath rakhi ja sakti hain.
- `least` un words ko bahar rakhta hai jo ittefaq se ek baar bole gaye.

> **Note:** `s` ke bina, jo word baaki jagah nahi hai uske liye 0 se divide karna padta.

## Hal tak pahuncho

### Example 1: do chhoti dukaanein

Teen words, `s = 1`. Yahan counts 5, 1, 0 hain aur baaki jagah 2, 2, 5. Neeche ke sums 6 + 3 = 9 aur 9 + 3 = 12 hain. Word 0: (6 / 9) / (3 / 12) = 2.67, score 0.98. Word 1: (2 / 9) / (3 / 12) = 0.89, score -0.12. Word 2: (1 / 9) / (6 / 12) = 0.22, score -1.50.

**Kyun ye example?** Yahan sums alag hain, isliye dikhta hai ki unka sach mein asar hota hai.

### Brute force

Har word ke liye saari dukaanon par chalo, phir sabse achha word baar baar dhoondho. 5000 words aur `k` = 5000 par ye plain Python mein 25 million comparisons hain.

### Optimal

Column sums lo aur is dukaan ki row ghatao: yahi baaki jagah ki ginti hai. Phir dono shares aur log poore arrays par chalte hain. Kam se kam `least` count wale words chuno aur unhe ghatte round kiye score se, phir number se sort karo.

## Code likho

Input padho, `stand_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · V + V log V) hai aur extra space O(V) hai.

Aam galti: Upar `s` jodna par neeche `s` guna `V` na jodna. Tab shares ka sum 1 nahi hota, aur har score barabar maatra se galat hota hai, isliye kram sahi dikhta hai aur galti chhup jaati hai.

**Khaas word wo nahi jo sabse zyada bola gaya, balki wo jo yahan baaki jagah se zyada bola gaya.**
