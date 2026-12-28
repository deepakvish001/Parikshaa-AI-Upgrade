## Samasya

**Weights ki har list ke liye batao ki uska miss sabse chhota possible hai ya nahi, aur nahi to ek weight badalne se kitna bachta.**

```text
Input   Output
1       yes 0.000000
3 2 3   no 0.800000
1 0 1   no 20.000000
1 1 0
1 2 5
0 2
1 1
0 0
```

Claim 1 ke baad (1, -2, 1) bachta hai. Uska sum 0 hai aur (0, 1, 2) ke saath sum bhi 0, isliye koi weight kuch nahi bacha sakta.

## Samasya samjho

- Har column ek sum deta hai: column guna jo bacha.
- Saving us sum ka square hai, bata column ka apna square.
- Columns ek doosre par depend karein to kai lists ek hi andaaza deti hain aur sab right hain.

> **Note:** Achhe fit ke bache hue numbers ka sum zero tabhi hota hai jab ones ka column ho. Wo `n` checks mein se ek hai, saare nahi.

## Hal tak pahuncho

### Example 1: ek naap, do prints

Column (1, 2) hai, y (4, 3) hai aur claim 1 hai. Bachta hai (3, 1). Sum 3 + 2 = 5 hai aur column ka square 5, isliye saving 25 / 5 = 5: miss 10 se 5 ho jaata hai. Weight 1 + 5 / 5 = 2 hona chahiye, jisse (2, -1) bachta hai, aur 2 - 2 = 0.

**Kyun ye example?** Ek badlaav ke baad sum zero hai, aur yahi right claim ki nishaani hai.

### Brute force

Poora solve karke sabse chhota miss nikalo, phir har weight ke badlaav par naya miss jodo. Ye pass ho sakta hai, par zaroorat se bahut zyada kaam hai, aur jo solver ek hi jawab maanta hai wo columns ke ek doosre par depend karne par toot jaata hai.

### Optimal

Maano r wo hai jo bacha. r har column se right angle par ho, to unke har mix se bhi right angle par hai. Doosre weights r mein aisa hi mix jodte hain, aur Pythagoras se miss sirf badh sakta hai. Isliye ek weight se kuch na bache to kisi se kuch nahi bachta. Ek product `A.T @ left` saare claims ek saath kar deta hai.

## Code likho

Input padho, `check_claims` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n · k) hai aur extra space O(m · k) hai.

Aam galti: Claims mein se sabse achhe ko right keh dena. Ho sakta hai sab galat hon.

**Fit tab poora hai jab bache hue numbers ka kisi column se koi rishta na ho.**
