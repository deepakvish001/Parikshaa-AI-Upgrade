## Samasya

**Line ke wo tags dhundo jinke words, kadam, start aur end ka jod sabse bada ho.**

```text
Input        Output
1            4.000000
3 2          0 0 1
0.00 0.50
0.00 0.00
0.00 2.00
-1.00 1.00
1.00 0.00
1.00 0.00
1.00 0.00
```

Do raaste 4 tak pahunchte hain: `0 0 1` aur `0 1 1`. Dono tag 1 par khatam hote hain, aur usse pehle 0, 1 se chhota hai, isliye `0 0 1` print hota hai.

## Samasya samjho

- Scores logs hain, isliye kuch multiply nahi hota.
- `move[a, b]` row `a` se column `b` ki taraf padha jaata hai.
- Ek hi word ho to `move` ka koi kaam nahi.

> **Note:** Sabse achha raasta har word ke sabse achhe tag ka raasta nahi hota. Wo kisi word ko doosri pasand de sakta hai taaki padosi theek baithein.

## Hal tak pahuncho

### Example 1: do words

Do tags. Word 0 ke scores 2 aur 1, word 1 ke 0 aur 0. Kadam: 0 se 0 hai -3, 0 se 1 hai -3, 1 se 0 hai 0, 1 se 1 hai 1. Word 0 ke baad tag 0 aage hai, par word 1 ke best total 1 (1 se) aur 2 (1 se) hain. Raasta hai 1 1.

**Kyun ye example?** Pehle word ke baad jo aage hai, wo sabse achhe raaste par nahi hai.

### Brute force

Saare raaste K ki power n hain. Das tags aur das words par hi das billion.

### Optimal

Do raaste jo ek hi word par ek hi tag par rukein, unka aage ka hissa ek jaisa hai, isliye sirf behtar wala rakhna hai. Har word par K total bachte hain. Har naya total pehle ke K tags aazmata hai, aur pehla sabse bada hi sabse chhota tag hai, jo tie rule hai. Rakhe hue origins ant se shuru tak raasta dete hain.

## Code likho

Input padho, `best_road` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · K^2) hai aur extra space O(n · K) hai.

Aam galti: Har word ke leader se aage ki taraf raasta banana. Zaroori nahi ki leaders ek hi raaste se jude hon.

**Jagah ek, to aage bhi ek: sirf sabse achha ateet rakho.**
