## Samasya

**Apna rule type kaise likhein, rules jodein aur har stage ka leader rakhein?**

```text
Input       Output
2 4         1
+c -m +k    2
1 50 10 3   3
2 40 5 2    4
1 50 8 1
1 50 8 4
```

Act 3 minutes par act 1 ko haraata hai kyunki cheer barabar hai. Act 4 crew par act 3 ko haraata hai kyunki pehle do rules 0 dete hain. Act 2 stage 2 par akela hai.

## Samasya samjho

- Rules order mein lagte hain; baad wala tabhi maayne rakhta hai jab pehle wale sab 0 dein.
- Har stage ka apna leader hai, aur barabar acts mein pehle wala rehta hai.

> **Note:** scores -2000000000 se 2000000000 tak hain, isliye unka antar `int` mein nahi aata.

## Hal tak pahuncho

### Example 1: do acts par teen rules

Rules `+c -m +k`. Act A (7, 4, 1) hai, act B (7, 4, 5) hai. Cheer 0 deta hai, minutes 0 deta hai, crew kehta hai B aage hai, to `rank(B, A)` negative hai aur B leader ban jaata hai.

**Kyun ye example?** jawab sirf teesre rule se aaya.

### Brute force

Stage ka har act rakho aur har act ke baad list ko judge se sort karo. Sahi hai, par ek stage par 40000 acts ho to lagbhag 800 million comparisons hote hain.

### Optimal

`Judge` mein ek hi abstract method hai, isliye `(a, b) -> ...` ek `Judge` hai. `higher` aisa lambda deta hai jo arguments ulte karke `Integer.compare` use karta hai. `flipped` deta hai `(a, b) -> rank(b, a)`. `thenBy` pehle `rank` call karta hai aur 0 par hi `next.rank`. Stage ek `best` act rakhta hai aur naya act usse aage ho to badal deta hai, itna kaafi hai kyunki acts kabhi hat-te nahi.

## Code likho

Ek `Judge` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(m + q) hai.

Aam galti: `return key(b) - key(a)`, jiska sign door wale scores par overflow se badal jaata hai.

**Ek abstract method interface ko lambda type banata hai; default methods se rules badhte hain.**
