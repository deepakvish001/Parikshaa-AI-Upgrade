## Samasya

**Item s banao aur ek cook ka total kaam aur kai cooks ke saath poora hone ka time batao.**

```text
Input         Output
5 5 1 1       17 14
5 3 7 2 100
1 2
1 3
2 4
3 4
4 5
5
```

Item 5 taiyaar hai, to uska kuch nahi lagta. Items 4, 2, 3 aur 1 bante hain, 17 minute ka kaam. Sabse dheemi chain 4, 3, 1 hai, yaani 2 + 7 + 5 = 14.

## Samasya samjho

- Zaroorat `a b` kehti hai ki `b` pehle aata hai.
- Taiyaar item ka kuch nahi lagta, aur uski apni zarooratein matter nahi karti.
- Do items jise use karte hain wo ek hi baar banta hai.

> **Note:** Kaafi cooks hon to jawab s par khatam hone wali zarooraton ki sabse bhaari chain hai.

## Hal tak pahuncho

### Example 1: ek base jo do baar use hota hai

Item 1 ko 2 aur 3 chahiye, aur dono ko 4. Times 1, 2, 3, 4 hain aur kuch taiyaar nahi. Ek cook 10 minute kaam karta hai. Zyada cooks ho to 4 minute 4 par, item 2 minute 6 par, item 3 minute 7 par, aur item 1 minute 8 par poora.

**Kyun ye example?** Base item 4 shared hai, to use ek baar jodna zaroori hai.

### Brute force

Saari zarooratein baar-baar padho jab tak kuch badle. Lambi chain me utne hi rounds lagte hain jitne items.

### Optimal

s se depth first walk shuru karo aur taiyaar items ke andar mat jao. Item apni saari zarooraton ke baad handle hota hai. Tab uska time total me ek baar jodo. Uska finish time uska apna time plus zarooraton ka sabse bada finish hai, taiyaar ke liye 0. s ka finish doosra jawab hai.

## Code likho

Input padho, `cookTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-special-what-must-be-c-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: taiyaar item ke aage chale jaana aur uski zarooratein bhi pakana.

**Graph ko wahan kaato jahan kaam ho chuka hai, phir sum aur longest path lo.**
