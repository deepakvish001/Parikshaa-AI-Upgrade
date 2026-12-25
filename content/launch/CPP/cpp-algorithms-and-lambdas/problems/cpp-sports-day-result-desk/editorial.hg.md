## Samasya

**Results ko ties bachaate hue kaise lagayein, ranks share karein, houses ka total nikalein aur kai time ranges jaldi batayein?**

```text
Input          Output
4 2 2 3        1 meena
ravi 12 1 0    2 ravi
meena 11 2 0   2 sara
john 9 2 1     DQ john
sara 12 2 0    houses 2 5
11 12          3
1 10           0
```

John ki slip disqualified hai, to wo aakhir mein jaata hai. Meena sabse tez hai. Ravi ki slip Sara se pehle aayi thi, to time 12 wale do mein wo pehle rehta hai, aur dono rank 2 hain.

## Samasya samjho

- Disqualified runner ki rank nahi, points nahi aur range mein ginti nahi.
- Barabar times ka slip order kabhi nahi badalta, naam kuch bhi ho.
- Sawaal ke dono sire shamil hain.

> **Note:** tie ke baad ranks numbers skip karti hain.

## Hal tak pahuncho

### Example 1: pehle number par tie

Times 8, 8 aur 10 lo, `top = 3`. Ranks 1, 1 aur 3 hain, 1, 1, 2 nahi. Points 3, 3 aur 1 hain. Range 8 se 9 mein do finishers hain.

**Kyun ye example?** ye skip hui rank aur shamil lower end dono dikhata hai.

### Brute force

Har sawaal par finishers par `count_if` chalao. Ye sahi hai, par 40000 runners par 40000 sawaal matlab 1.6 billion checks.

### Optimal

`stable_partition` finishers ko aage laata hai aur dono groups ko slip order mein rakhta hai. Sirf finishers par times compare karta `stable_sort` tied runners ka order rakhta hai. Sorted list mein rank us time wale pehle runner ke index se ek zyada hai, to tie par pichli rank copy karo. Har finisher ke points uske house mein jodo. Ab times badhte hain, to `lower_bound` pehla time jo `low` se chhota nahi aur `upper_bound` pehla jo `high` se bada hai dhoondta hai; dono ka distance answer hai. Dono ek lambda lete hain jo `Runner` ko number se compare karti hai, arguments ulte order mein.

## Code likho

Input padho, `standings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + q log n) hai aur extra space O(n) hai.

Aam galti: `upper_bound` wali lambda mein `lower_bound` wala hi argument order likhna.

**Ek baar sort karo, ties stable rakho, aur ranges binary search se batao.**
