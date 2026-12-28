## Samasya

**Aakhri jagah se neeche ki taraf jagah tay karo, har baar khule runners mein se ek ko swap karke.**

```text
Input          Output
2              5 3 7 9
4              12 11
7 3 9 5
0.5 0.0 0.75
2
11 12
0.25
```

Jagah 3, 2 aur 1 ko parts 2, 0 aur 1 milte hain. Line 7 3 5 9 banti hai, phir 5 3 7 9, aur aakhri step mein koi nahi hilta.

## Samasya samjho

- Jagah `i` par 0 se `i` tak ka koi bhi runner aa sakta hai, isliye uska apna runner bhi reh sakta hai.
- Har step par parts ek kam hote hain, kyunki ek aur jagah tay ho jaati hai.
- Input line waisi hi rehni chahiye, isliye copy par kaam karo.

> **Note:** "Fair" ka matlab hai ki har order ka mauka barabar hai. 3 runners ke liye parts mein girne ke 3 · 2 = 6 tareeke hain, aur har ek se 6 mein se alag order banta hai.

## Hal tak pahuncho

### Example 1: teen runners

Line 4, 5, 6 hai aur numbers 0.5 aur 0.25. Jagah 2 ke 3 parts hain: 0.5 · 3 = 1.5, to part 1. Line ab 4, 6, 5 hai. Jagah 1 ke 2 parts hain: 0.25 · 2 = 0.5, to part 0. Final order 6, 4, 5 hai.

**Kyun ye example?** Parts ki ginti 3 se 2 hoti hai, aur yahi asli baat hai.

### Brute force

Parts ko ek ek karke dekh kar sahi part dhoondho aur har swap ke baad nayi line banao. 40,000 runners par ye kareeb ek billion steps hain.

### Optimal

`u` ko parts ki ginti se guna karne par pata chalta hai ki usse pehle kitne parts hain, isliye guna ka poora hissa seedha `j` hai. Swap sirf do jagah chhoota hai. Har runner par ek hi baar kaam hota hai.

## Code likho

Input padho, `relay_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har step par `n` parts kaatna. 3 runners par isse 6 orders ke liye 3 · 3 = 9 barabar tareeke bante hain. 9 ko 6 mein barabar nahi baant sakte, isliye kuch orders zyada baar aate hain.

**Sirf khuli jagahon mein se chuno, aur us jagah ko khud bhi gino.**
