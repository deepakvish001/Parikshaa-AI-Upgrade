## Samasya

**Booth ke average wale rule ko har shuffle par ek baar score do, phir scores ka average aur spread batao.**

```text
Input         Output
2             7.615773 13.546217
4 2 2         10.580995 4.193457
1 1 2 2       3.570714
10 14 30 20   3.570714 0.000000
0 1 2 3
0 2 1 3
3 3 1
5 5 8
6 9 12
2 0 1
```

Piles {0, 2} aur {1, 3} ke saath squared galtiyon ka jod 232 hai. Uska chauthai 58 hai aur root 7.615773.

## Samasya samjho

- `orders[r][p]` ek row hai, `p` uski jagah hai, aur pile sirf jagah se tay hoti hai.
- Score root lene se pehle shuffle ki saari `n` rows ko jodta hai.
- Spread `R - 1` se divide karta hai, kyunki average unhi scores se bana hai.

> **Note:** Zyada shuffles average ko sthir banate hain. Wo nayi rows nahi laate, isliye chhoti list badi nahi ho jaati.

## Hal tak pahuncho

### Example 1: teen rows aur do piles

Rows 0, 1, 2 sab booth 1 ki hain, values 4, 6, 14, aur shuffle 2 0 1 hai, `k` 2. Rows 2 aur 1 pile 0 mein jaati hain, row 0 pile 1 mein. Row 0 ka guess (14 + 6) / 2 = 10 hai, galti 6. Rows 1 aur 2 ka guess 4 hai, galti 2 aur 10. Score (36 + 4 + 100) / 3 ka root hai, lagbhag 6.83.

**Kyun ye example?** Yahan jagah aur row number alag hain, isliye dono mein gadbad ho to dikh jaati hai.

### Brute force

Har row ke liye baaki piles ki saari rows dekho. 4000 rows aur 20 shuffles par ye 320 million baar dekhna hai.

### Optimal

Har row ki pile `pile[order] = places mod k` se likho. Booth aur pile ke har jode ko ek cell number do aur har cell ka sum aur ginti ek baar mein jodo. Booth ka train hissa booth ka total minus row ki apni pile ka cell hai. Jahan kuch na bache, wahan saari rows ka total minus apni pile lo. Phir score array ki ek line hai.

## Code likho

Input padho, `score_shuffles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R * (n + booths * k)) hai aur extra space O(n + booths * k) hai.

Aam galti: `orders` ki line ko jagahon ki list maan lena. Ye sirf un shuffles par chalta hai jo apne hi ulte hain.

**Ek score ek baar ki kismat hai; spread batata hai ki us par kitna bharosa karein.**
