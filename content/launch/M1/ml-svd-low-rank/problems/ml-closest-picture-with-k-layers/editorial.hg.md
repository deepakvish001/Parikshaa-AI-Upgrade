## Samasya

**`A` ke sabse kareeb wali table nikalo jo har row ke ek number, har column ke ek number aur $k$ layers se bani ho, aur batao kitna bacha.**

```text
Input   Output
2       2.00000
2 2 0   0.00000 3.00000
1 2     4.00000 7.00000
3 8     0.00000
2 2 1   1.00000 2.00000
1 2     3.00000 8.00000
3 8
```

Bina layer ke sabse achhi table 0, 3, 4, 7 hai. Baaki 1, -1, -1, 1 hai, jo ek hi layer hai, isliye `k` = 1 par kuch nahi bachta.

## Samasya samjho

- $r$, $c$ aur layers ek saath chune jaate hain, ek ke baad ek nahi.
- Means ke baad jo bachta hai usme zyada se zyada $\min(m, n) - 1$ layers hain.
- $r$ aur $c$ na hon to sabse kareebi table seedhe $k$ sabse strong singular layers hai.

> **Note:** Pehle layers aur baad mein means mat lo. Zero se door table ki sabse strong layer zyadatar uska mean batati hai aur ek layer usi par kharch ho jaati hai.

## Hal tak pahuncho

### Example 1: bade mean wali table

Rows (10, 12) aur (14, 12) lo. Row means 11 aur 13 hain, column means 12 aur 12, kul mean 12. Means se rows (11, 11) aur (13, 13) milti hain. Bacha (-1, 1) aur (1, -1), length 2. Isliye leftover `k` = 0 par 2 hai aur `k` = 1 par 0.

**Kyun ye example?** Jo bacha uski har row aur har column ka sum 0 hai. Yahi check karna chahiye.

### Brute force

$r$, $c$, $u$ aur $v$ ko baari baari sudharo, baaki ko fix rakh kar. Ye dheere dheere jawab tak jaata hai, aur do layers lagbhag barabar hon to bahut dheere.

### Optimal

Maano $H$ wo step hai jo row aur column means nikaalta hai. Fix layers $L$ ke liye sabse achhe $r$ aur $c$, $A - L$ ke means hain, isliye leftover $H(A) - H(L)$ hai. $H(L)$ mein bhi zyada se zyada $k$ layers hain. Isliye leftover $H(A)$ ki sabse achhi $k$ layers wale se chhota kabhi nahi hota. Theek wahi layers lene se wo mil jaata hai, kyunki unke means pehle hi 0 hain. Phir means wapas jod do.

## Code likho

Input padho, `closest_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · min(m, n)) hai aur extra space O(m · n) hai.

Aam galti: $r$ aur $c$ ko do free layers ginna. Layer mein koi bhi do lists ho sakti hain; $r$ aur $c$ mein ek side hamesha ones ki hai.

**Pehle wo hatao jo simple numbers samjha sakte hain, phir layers baaki par kharch karo.**
