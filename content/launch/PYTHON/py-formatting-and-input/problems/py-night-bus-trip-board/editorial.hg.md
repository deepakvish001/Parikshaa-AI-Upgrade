## Samasya

**Khaali lines wale text log se har trip ke baad share, bacha paisa, rounded cost aur sabse bada cost kya hai?**

```text
Input     Output
100 3 0   33 1 100 100
          4 1 10 100
9 2 0     -7 3 -20 100
-25 4 0   0
END
```

Khaali line trip nahi hai. 100 ko 3 mein baantne par 33 aur 1 bachta hai. Cost 9 100 se chhota hai. Refund -25 ko 4 mein baantne par -7 aur 3 bachta hai, aur wo -20 round hota hai.

## Samasya samjho

- Har word text ki tarah aata hai.
- Refunds cost ko negative bana dete hain.
- Sabse bada cost ab tak ki saari trips mein se hai.

> **Note:** sabse bada cost negative ho sakta hai, isliye wo 0 se shuru nahi ho sakta.

## Hal tak pahuncho

### Example 1: do refunds

Lines `-45 4 1` aur `-60 9 0` lo. Pehla cost -25 hai: `-25 // 4` -7 hai, 3 bachta hai, -25 round hokar -20 banta hai aur yahi ab tak sabse bada hai. Doosra cost -60 hai: `-60 // 9` -7 hai, 3 bachta hai, wo -60 round hota hai, aur sabse bada -25 hi rehta hai.

**Kyun ye example?** saare cost zero se neeche hain, jo 0 se shuru hone wale sabse bade ko tod deta hai.

### Brute force

Har cost rakho, phir har trip ke liye sabse bada dhoondhne ko pichhle saare cost dekho. Ye saaf taur par sahi hai, par 40000 trips par lagbhag 800 million comparisons karta hai.

### Optimal

Har line ko split karo; khaali list matlab khaali line. Teeno words ko numbers banao, taaki `night` 0 ya 1 ho aur night ki ginti mein jude aur 20 se multiply ho. `best` ko ek variable mein rakho jo `None` se shuru ho, aur naya cost bada ho to badlo. Python ka `//` neeche round karta hai aur `%` 0 se `people - 1` ke beech rehta hai, refunds par bhi. `round(cost, -1)` 5 par khatam hone wale cost ko even das par bhejta hai, isliye 25 se 20 aur 35 se 40 milta hai.

## Code likho

Input padho, `trip_board` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: word `"0"` ko truth value ki tarah test karna, jisse har trip night trip ban jaati hai.

**Pehle input badlo, phir negative numbers aur half ke liye Python ke rules par bharosa karo.**
