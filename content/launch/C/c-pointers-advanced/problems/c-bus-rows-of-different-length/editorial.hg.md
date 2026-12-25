## Samasya

**Jab har row ki apni lambai ho to seat kaise dhoondhen aur column kaise joden?**

```text
Input     Output
3         2
3 1 2 3   11
2 4 5     3 1 9 3
3 6 7 8   2 4 5
3         3 6 7 8
1 2
3 1
2 2 9
```

Seat 2 pehli row mein hai. Column 1 teeno rows ka pehla number leta hai.

## Samasya samjho

- `rows[i]` ek `int *` hai, aur `len[i]` batata hai ki use kahan tak padh sakte hain.
- Seats rows ke paar gini jaati hain, isliye rows ek-ek karke chhodni padti hain.

> **Note:** program rows ko memory mein alag order mein rakhta hai, isliye `rows[0] + k - 1` galat jagah pahunchta hai.

## Hal tak pahuncho

### Example 1: rows chhodna

2, 0 aur 4 seats wali rows lo aur seat 5 maango. Row 1 mein 2 seats hain, to 3 bache. Row 2 mein kuch nahi, 3 hi bache. Row 3 mein 4 hain aur 3 fit hota hai: jawab `rows[2] + 2`.

**Kyun ye example?** isme ek khaali row hai aur seat row ke beech mein hai.

### Brute force

Har seat ko row aur column ki list mein daalo aur list mein number dekho. Sahi hai, par aisi list banata hai jiski zarurat nahi.

### Optimal

Jab tak `k` fit na ho, `k` mein se poori row ki lambai ghatao; pehli row jahan `k <= len[i]` hai wahi seat rakhti hai, `rows[i] + k - 1` par. Address return karne se caller seat padh ya badal sakta hai. Column ke liye `rows[i][c - 1]` chhune se pehle `c <= len[i]` check karo, kyunki chhoti row mein wo seat hai hi nahi.

## Code likho

Input padho, `kth_seat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * r) hai aur extra space O(1) hai.

Aam galti: pointers ki table ko `int a[r][10]` jaisa ek block samajhna. Agli row kahan shuru hoti hai, ye kahin tay nahi. Doosri galti chhoti row se column padhna hai, jo kisi aur ki memory hai.

**Jagged rows mein har row apni lambai saath rakhti hai, aur har baar poochni padti hai.**
