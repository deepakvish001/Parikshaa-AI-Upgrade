## Samasya

**`a` aur `b` faces wale do dice ka sum `s` ya zyada aane ka chance nikaalo.**

```text
Input   Output
2       0.250000
6 4 8   0.000000
3 3 7
```

6 aur 4 faces ke saath 24 pairs hain, aur unmein se 6 ka sum 8 ya zyada hai, isliye chance 0.25 hai.

## Samasya samjho

- Har pair (pehla number, doosra number) ek outcome hai, aur aise `a` guna `b` outcomes hain.
- Sum `s` ke barabar ho to wo bhi success hai.
- Target 2 ya kam ho to jawab 1 hai, aur `a + b` se upar ho to 0.

> **Note:** Saare outcomes ki list ko sample space kehte hain. Ye list sahi likh lo to chance ke zyadatar sawaal aasaan ho jaate hain.

## Hal tak pahuncho

### Example 1: 2 faces wala dice aur 3 faces wala dice

Pairs hain (1,1), (1,2), (1,3), (2,1), (2,2), (2,3): kul chhah. Target 4 ke liye good pairs (1,3), (2,2) aur (2,3) hain. Chance 3/6 = 0.5 hai.

**Kyun ye example?** Possible sums 2, 3, 4 aur 5 hain, aur in chaar mein se do good hain. Yahan isse bhi aadha aata hai, par sirf kismat se. Target 5 ke liye sums 1/4 kahenge, jabki chhah mein se sirf ek pair good hai.

### Brute force

Har pehle number ke liye doosre dice ka sabse chhota kaafi number nikaalo aur wahan se faces gino. Isme `a` steps lagte hain, par dono siron par dhyaan rakhna padta hai.

### Optimal

Limits chhoti hain, zyada se zyada 10,000 pairs, isliye seedhe har pair ko dekho. NumPy mein pehle numbers ke column ko doosre numbers ki row mein jodne se sums ki poori table ban jaati hai. Jo cells kam se kam `s` hain unhe gino aur `a * b` se divide karo.

## Code likho

Input padho, `reach_chance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a * b) hai aur extra space O(a * b) hai.

Aam galti: Har sum ka chance barabar maan lena. Sabse bade sum ka sirf ek pair hota hai, jabki beech ke sum ke kai pairs hote hain.

**Pehle barabar chance wale outcomes ki list banao, phir gino.**
