## Samasya

**Har column mein, scaler ne test rows bhi dekhi hon to scaled test values kitni khisakti hain?**

```text
Input   Output
1       4.641268 1.585786
2 1 2
2 5
4 5
9 8
```

Column 1 mein value 9 Asha ke liye chhe failaav door hai, par Bharat ke liye sirf 1.358732, kyunki 9 ne khud uska mean aur failaav badha diya.

## Samasya samjho

- Sirf test rows scale hoti hain; train rows seekhne ke liye hain.
- Squares ka jod rows ki ginti se divide hota hai, ek kam se nahi.
- Barabar values wala column failaav 1 leta hai, aur ye har scaler ke liye alag tay hota hai.

> **Note:** Jo student sabse alag hai, usi par sabse pehle nazar jaani chahiye. Jis scaler ne use pehle dekh liya, wo yahi baat chhupa deta hai.

## Hal tak pahuncho

### Example 1: ek ajeeb bijli bill

Train 1 aur 3, test 8. Asha: mean 2, failaav 1, result 6. Bharat: mean 4, squares 9, 1 aur 16, failaav 26/3 ka root, lagbhag 2.943920, result lagbhag 1.358732. Shift lagbhag 4.641268 hai.

**Kyun ye example?** Poore scale ko kheenchne ke liye ek hi test row kaafi hai.

### Brute force

Seedhe loops se har column par jao aur numbers ke dono jode nikalo. Ye dheema nahi hai, bas likhne mein lamba hai.

### Optimal

Kaam do baar ek hi hai, isliye use ek helper mein rakho: rows andar, har column ka mean aur failaav bahar. Use pehle train rows do, phir upar-neeche rakhi saari rows. Test rows ko dono se scale karo, ghatao, sign hatao aur har column mein sabse badi value lo.

## Code likho

Input padho, `scaler_shift` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) · d) hai aur extra space O((n + m) · d) hai.

Aam galti: Ye poochhna ki failaav zero hai ya nahi. 0.1, 0.1, 0.1 mein rounding se failaav 0.00000000000000001 ke paas reh sakta hai, aur usse divide karne par bahut bada number aata hai. Sabse badi aur sabse chhoti value ki tulna karo.

**Jo bhi seekha jaata hai, chahe ek mean hi ho, wo sirf train rows se seekha jaata hai.**
