## Samasya

**Ek sawaal ke kai replies se ek doubt banao, dekho ki doubt galat jawab ki taraf ishaara karta hai ya nahi, aur goal ke andar zyada se zyada jawab dikhao.**

```text
Input                       Output
1                           0.000000000 1.098612289 0.636514168
3 3 0.70 60                 1.000000000 3
1 -5.00 -5.00 -6.00
1.00 0.90 0.80
0.80 1.00 0.75
0.90 0.70 1.00
0 -4.00 -4.00 -4.00
1.00 0.90 0.20
0.30 1.00 0.10
0.10 0.20 1.00
1 -900.00 -900.00 -900.00
1.00 0.10 0.90
0.20 1.00 0.10
0.95 0.00 1.00
```

Teen doubts 0, log 3 aur ek beech ka hai. Teen mein se do jawab sahi hain, 60 percent se zyada, isliye saare dikha sakte hain.

## Samasya samjho

- `entail` ki dono directions `line` tak pahunchni chahiye.
- Reply sirf group ke pehle reply se compare hota hai.
- Limit barabar doubt wale jawabon ko alag nahi kar sakti.

> **Note:** Doubt andaaze pakadta hai, pakki galtiyan nahi. Jo helper paanch baar ek hi tarah galat ho, uska doubt 0 hai.

## Hal tak pahuncho

### Example 1: do kahaniyan

Do replies ke logs -1 aur -1 minus log 3 hain, aur matlab alag. Scale karke chances 3/4 aur 1/4 hain. Doubt $0.75 \log(4/3) + 0.25 \log 4 = 0.562$ hai. Barabar chances par wo 0.693 hota.

**Kyun ye example?** Pasandeeda kahani doubt ko kam karti hai, jo seedhi ginti nahi dekhti.

### Brute force

Har galat ko har sahi jawab se compare karo aur har limit dobara dekho: 5,000 sawaalon par 25 million steps, aur har group ke liye ek Python loop.

### Optimal

Replies par chalo, saare sawaal ek saath: pehle replies ka mask aur `same` ka column batate hain ki kaunsa group fit hai. Exponent se pehle har sawaal ka sabse bada log ghatao. Sahi jawabon ke doubts sort karo aur har galat ki jagah left se aur right se dhoondo; dono jagahon ka mean hi jodi ka score hai. Limit ke liye doubt ke order mein running sums lo aur unhe sirf wahan padho jahan doubt badalta hai.

## Code likho

Input padho, `hold_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q r^2 + q log q) hai aur extra space O(q r^2) hai.

Aam galti: Goal chhootne wali pehli limit par ruk jaana. Doubt 0 wala galat jawab shuruaat bigaad deta hai, aur baad ki limits phir bhi goal tak pahunch sakti hain.

**Kahaniyan gino, sentences nahi, aur tabhi bolo jab kahaniyan milti hon.**
