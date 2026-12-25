## Samasya

**Har pole ka source yaad rakho aur kisi range ka total house wire batao.**

```text
Input         Output
4 4           80
10 20 30 50   40
1 2 1 1       20
2 1 4
1 2 4 3
2 1 4
2 3 4
```

Shuru me sab pole, pole 1 se lete hain aur 80 metre chahiye. Badlaav ke baad poles 2 se 4, pole 3 se lete hain aur kul 40 metre chahiye, aur poles 3 aur 4 ko 20.

## Samasya samjho

- Entry 1 sirf ye badalti hai ki range ka har pole kis pole se bijli leta hai. Positions kabhi nahi hilti.
- Jo pole khud apna source hai, use wire nahi chahiye.
- Source range se bahut door bahar bhi ho sakta hai.

> **Note:** Ek pole ka wire uski jagah aur uske source par depend karta hai. Isliye ek source wale poore block ka formula ban jaata hai.

## Hal tak pahuncho

### Example 1: beech me ek source

Poles 2, 4 aur 9 par lo, har ek par 1 ghar, aur sab 4 wale pole se lete hain. Left pole ko 2, beech wale ko 0, right wale ko 5 chahiye. Running totals se left hissa `4·2 - (2+4)` aur right hissa `9 - 4·1` hai, yaani 2 + 5 = 7.

**Kyun ye example?** Source block ke andar hai, isliye formula ke dono taraf use hote hain.

### Brute force

Har pole ka source rakho aur har entry par range par chalo. 30000 poles aur 30000 entries me ye karib 900 million steps hai.

### Optimal

`w` aur `w · pos` ke running totals ek baar banao. Poles `a..b` aur source `p` wala node `p` par tootta hai: left me wire `pos[p] · W - WX`, right me `WX - pos[p] · W`. To node naya source O(1) me le leta hai. Lazy source wala segment tree rakho, children me jaane se pehle tag neeche bhejo, aur wapas aate waqt dono children jodo.

## Code likho

Input padho, `wireCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:poles-fed-from-chosen-substati-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: poore node ke liye ek hi absolute value lena. Source node ke andar ho to ye galat hai.

**Lazy tag koi bhi value ho sakti hai, agar node sirf us tag se apna jawab nikaal sake.**
