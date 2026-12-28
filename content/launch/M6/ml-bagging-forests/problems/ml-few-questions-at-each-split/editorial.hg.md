## Samasya

**Diye hue order mein features palto jab tak `m` kaam ke na dikh jaayein, aur sirf unmein se sabse achha cut return karo.**

```text
Input         Output
2             2 7.500000 100.000000 2
4 3 1         -1 0.000000 0.000000 2
5 1 7
5 2 7
5 3 8
5 4 9
10 20 30 40
0 2 1
3 2 2
4 4
4 4
4 4
1 2 3
1 0
```

Feature 0 har jagah ek jaisa hai, isliye chhoot jaata hai; feature 2 hi dekha jaata hai, aur 7.5 par kaatne se means 15 aur 35 aate hain, fall 100.

## Samasya samjho

- Palti hui entries mein sab ginte hain, dekhe hue mein sirf wo jo badalte hain.
- Cut do alag values ke beech hota hai, barabar values ke group ke andar kabhi nahi.
- Tie feature ke number se sulajhta hai, order mein uski jagah se nahi.

> **Note:** Ho sakta hai node sabse achha feature dekh hi na paaye. Yahi chahiye: ek tree thoda kharab hota hai, par saare trees ek saath wahi galti karna band kar dete hain.

## Hal tak pahuncho

### Example 1: teen scooters aur do features

Kharch 10, 20, 60. Order: wheels (constant), umar 1, 2, 3, phir km 5, 9, 7. Umar ko 2.5 par kaato to 10, 20 ek taraf aur 60 doosri taraf: means 15 aur 60, fall 2/9 · 45 · 45 = 450. Km ko 6 par kaato to 10 alag aur 20, 60 alag: means 10 aur 40, fall 200. Umar jeetti hai, teen entries palti gayi.

**Kyun ye example?** Pehla card constant hai, isliye dikhta hai ki do features dekhne mein teen card lag sakte hain.

### Brute force

Har midpoint par kharch baanto aur dono variance dobara nikalo. 5,000 alag values wala ek hi column 25 million steps maangta hai.

### Optimal

Pehle wo columns dhoondho jinki sabse chhoti aur sabse badi value alag hai, aur order mein unke pehle `m` rakho. Har ek ko sort karo aur kharch ko saath le chalo; running sum har cut ka left total hai. Fall dono share ke guna aur dono means ke farq ke square ka guna hai, isliye variance ki zaroorat nahi. Barabar values ke beech ki jagah kaat do aur sabse bade mein se pehla lo.

## Code likho

Input padho, `best_of_few` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n p + m n log n) hai aur extra space O(n m) hai.

Aam galti: Pehli `m` entries lekar baad mein constant wale hatana. Tab node bahut kam features dekhta hai, ya ek bhi nahi.

**Pehle columns chuno, phir ek sort aur ek running sum se har cut aazmao.**
