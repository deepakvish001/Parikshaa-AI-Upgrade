## Samasya

**Saare random kramon par k jagah wale board par likhe scores ka expected sum nikaalo.**

```text
Input     Output
4 1       833333351
5 8 5 2
```

8 hamesha likha jaata hai. 5 tabhi likha jaata hai jab 5 ya zyada wale teen scores me wo pehle aaye, chance 1/3. 2 ke aise chaar scores hain, chance 1/4.

## Samasya samjho

- Score act ke perform karte hi likha jaata hai, chahe baad me wo board se hat jaaye.
- Pehle aaya barabar score aage rehta hai, to barabar scores ek doosre ko rokte hain.
- Jawab ek fraction hai, jo modular inverse se diya jaata hai.

> **Note:** Jab `k` kam se kam `n` ho, to har score likha jaata hai.

## Hal tak pahuncho

### Example 1: do jagah wala board

k = 2 aur scores 9, 6, 3 lo. 9 jitna achha sirf ek act hai, to wo pakka likha jaata hai. 6 ke liye aise do acts aur do jagah hain, to wo bhi pakka. 3 ke liye teen acts aur do jagah hain, chance 2/3. Expectation 9 + 6 + 2 = 17 hai.

**Kyun ye example?** Isme minimum ke dono case dikhte hain: jagah se kam achhe acts, aur zyada.

### Brute force

Har kram try karke gino. n! kram hote hain, jo karib 10 acts ke baad namumkin hai.

### Optimal

Expected sum har hisse ke expected ka jod hai, chahe acts ek doosre par tike hon. Ek act ke liye sirf wo m acts dekho jinka score barabar ya bada hai. Unka aapsi kram uniform hai, to ye act unme 1st se mth tak barabar chance se hai. Wo tab likha jaata hai jab pehle k me ho. To `score * min(k, m) / m` jodo. Sort karke har m nikaalo, barabar scores ka m ek hi, aur 1 se n ke inverses pehle bana lo.

## Code likho

Input padho, `expectedBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:talent-board-expected-points-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar scores ko alag m dena, ya k bada hone par bhi `k / m` lagana.

**Ek item ka chance poochho, phir jodo.**
