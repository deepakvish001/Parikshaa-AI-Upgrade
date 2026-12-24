## Samasya

**Sabse kam trades batao jo ek aisi ring banayein jiski total cost zero se kam ho.**

```text
Input    Output
4 5      3
1 2 2
2 3 -4
3 1 1
3 4 1
4 1 -5
```

1 ya 2 trades wali koi ring nahi. Ring 1, 2, 3 me 3 trades hain aur cost -1, to jawab 3.

## Samasya samjho

- Zone se usi zone ki trade ek trade wali ring hai.
- Kamaai kitni hai matter nahi karta, bas total zero se kam ho.
- 0 total nahi ginta.

> **Note:** Sabse chhoti kamaane wali ring koi zone repeat nahi karti. Karti to do chhoti rings me toot jaati, aur unme se ek kamaati.

## Hal tak pahuncho

### Example 1: chhoti ring bamukabla ameer ring

Zones 1, 2 ke beech 3 aur -4 ki trades lo, aur 5 trades ki ek ring jo 100 kamaati hai. Jodi 2 trades me -1 deti hai, to jawab 2 hai, chahe doosri ring bahut zyada kamaaye.

**Kyun ye example?** Sabse bada munafa dhoondhne ki aadat ko rokta hai.

### Brute force

Bina repeat zones wali har ring likho aur negative total wali sabse chhoti rakho. Rings ki ginti phat jaati hai.

### Optimal

T_L[i][j] ko zyada se zyada L trades wali sabse sasti chain maano. T_1 ki diagonal par 0 rakho, taaki wahin rehna allowed ho. T_a aur T_b ko beech ke zone par minimum lekar jodne se T_(a+b) milti hai. L tak ki koi ring tabhi kamaati hai jab T_L ki diagonal me negative ho, aur bade L par ye sach rehta hai. T_1, T_2, T_4 aur aage banao. Phir badi se chhoti jodo, aur jod tabhi rakho jab diagonal negative na bane. Jawab rakhe hue total se ek zyada hai, ya n tak pahunche to -1.

## Code likho

Input padho, `shortestRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-paying-power-ring-run]]

Time complexity O(n³ log n) hai aur extra space O(n² log n) hai.

Aam galti: pehle kamaane wale power of two par ruk jaana, jo sirf andaaza deta hai.

**Jab property steps ki ginti me monotone ho, to doubled tables par lifting karo.**
