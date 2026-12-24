## Samasya

**Dono diary me usi kram me milne wali fasalon ki list ka sabse bada total daam batao.**

```text
Input                                                  Output
1 1 10 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1   10
abc
cab
```

Diaries abc aur cab hain. Dono me ab hai, jo 2 deta hai, aur dono me c hai, jo 10 deta hai. a, b aur c teeno ek kram me kisi saanjhe plan me nahi aate, to jawab 10 hai.

## Samasya samjho

- Plan dono diary ka kram rakhta hai, gaps allowed hain.
- Payment plan ki har fasal ka daam jodti hai.
- Har entry zyada se zyada ek baar use hoti hai.

> **Note:** Ab length matter nahi karti, sirf total daam.

## Hal tak pahuncho

### Example 1: sasti jodi banaam mehengi akeli

s ka daam 2, m ka 3 aur g ka 9 maano, diaries `gsm` aur `smg`. Saanjha plan `sm` 5 deta hai. Akela plan `g` 9 deta hai. Teeno ek kram me nahi aate, to 9 jeetta hai.

**Kyun ye example?** Yahan lamba plan haarta hai, aur sirf length ginne wala tareeka yahin galti karta hai.

### Brute force

Pehli diary ka har subset lekar doosri me check karo. 1500 entries me ye namumkin hai.

### Optimal

Cell me `a` ki pehli `i` aur `b` ki pehli `j` entries se bana sabse mehenga plan rakho. Plan `a` ki aakhri entry chhod sakta hai (upar ka cell) ya `b` ki (baayein ka cell). Aakhri dono letters barabar hon to wo jodi par khatam bhi ho sakta hai: diagonal cell plus daam. In choices me sabse bada lo. Do rows ki memory kaafi hai.

## Code likho

Input padho, `bestShared` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-farms-costly-crop-order-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: sabse lamba saanjha plan nikaal kar uske daam jodna. Ek mehengi fasal wala chhota plan kahin zyada de sakta hai.

**Jab match ka weight ho, to table ko weight badhana hai, length nahi.**
