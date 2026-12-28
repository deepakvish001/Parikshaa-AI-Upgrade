## Samasya

**Har desk ka precision, recall aur F1 do, aur phir un desks ka average F1 jo kahin bhi aati hain.**

```text
Input         Output
1             1.000000 0.666667 0.800000
6 4           0.500000 1.000000 0.666667
0 0 0 1 1 2   0.000000 0.000000 0.000000
0 0 1 1 1 1   0.000000 0.000000 0.000000
              0.488889
```

Desk 0 ko do messages mile, dono sahi, jabki uske teen the: precision 1, recall 0.666667, F1 0.8. Desk 1 ko chaar messages mile par sirf do uske the. Desk 2 ka eklauta message kho gaya. Teeno F1 ka average 0.488889 hai.

## Samasya samjho

- Har row ek desk ki hai, badhte number ke kram mein.
- Neeche zero ho to jawab 0 hai, na error aur na `nan`.
- Jo desk kahin nahi aati uski row hai, par average mein jagah nahi.

> **Note:** Khaali class par kai libraries warning deti hain ya alag jawab deti hain, isliye interviewer dekhta hai ki tum likhne se pehle ye poochte ho ya nahi.

## Hal tak pahuncho

### Example 1: chhoti dukaan ka inbox

Sahi desks 0, 1, 1 hain aur chuni gayi 0, 0, 1. Desk 0 do baar chuni gayi, ek sahi: P 0.5, R 1, F 2/3. Desk 1 ek baar chuni gayi, sahi, do mein se: P 1, R 0.5, F 2/3. Macro F1 0.666667 hai.

**Kyun ye example?** Dono desks mein precision aur recall jagah badalte hain, isliye row aur column ki gadbad turant dikh jaati hai.

### Brute force

Har desk ke liye saare messages dobara dekho. 50 desks aur 100,000 messages par Python loop mein ye 5 million steps hain.

### Optimal

Teen ginti kaafi hain. Chuni gayi list mein har number gino, sahi list mein har number gino, aur jahan dono list ek jaisi hain un messages mein har number gino. Har ginti mein `k` jagah pakki rakho, warna aakhri desks gayab ho jaati hain. Phir zero se bachkar divide karo. Ginti se likha F1 sirf ek bachaav maangta hai, kyunki wo P + R se divide nahi karta.

## Code likho

Input padho, `desk_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: Saari `k` desks par average lena, ya sirf sahi labels wali desks par. Pehla khaali desks ki saza deta hai, doosra bekaar ka chunaav maaf kar deta hai.

**Pehle gino, har division ko zero se bachao, aur bolkar batao ki average mein kaunsi classes hain.**
