## Samasya

**Alag-alag stretches ko unki length se badal kar word ko chhota karne ke saare tareeke list karo.**

```text
Input   Output
ab      ab
        a1
        1b
        2
```

ab me dono letters ko rakha ya chhupaya jaata hai. Dono chhupane par 2 length ka ek stretch banta hai, kabhi 1 aur 1 do numbers nahi.

## Samasya samjho

- Ek number poore chhupe stretch ke liye hota hai.
- Do numbers kabhi saath-saath nahi aate.
- n length ke word ke theek 2 ki power n forms hote hain.

> **Note:** Number do digit ka ho sakta hai, jaise baarah letters saath chhupein to 12.

## Hal tak pahuncho

### Example 1: teen letters

dog lo. d aur o rakho: phir g rakha ya chhupa, to dog aur do1. d rakho, o chhupao: d1g aur d2. d pehle chhupane par 1og, 1o1, 2g aur 3 milte hain.

**Kyun ye example?** Isme do numbers wala form bhi dikhta hai aur wo form bhi jisme chhupa stretch word ke aakhir tak jaata hai.

### Brute force

Chhupi positions ka har set try karo, har set ka form banao aur sort karo. 15 letters ke liye chalta hai par har set ke liye grouping dobara karta hai.

### Optimal

Letters par chalo aur rakho ya chhupao chuno. Bas `run` yaad rakho, yaani abhi chhup rahe stretch ki length. Use rakhe gaye letter se theek pehle ya word ke aakhir me likho. Har choice set se alag form banta hai, isliye kuch hatana nahi padta. Pehle rakhna try karne se maanga hua order milta hai.

## Code likho

Input padho, `shortForms` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-attendance-board-short-run]]

Time complexity O(2^n · n) hai aur extra space O(n) besides the answer hai.

Aam galti: aakhir me `run` likhna bhool jaana, jisse `a1` jaisa form `a` ban jaata hai.

**Number likhna tab tak taalo jab tak stretch sach me khatam na ho.**
