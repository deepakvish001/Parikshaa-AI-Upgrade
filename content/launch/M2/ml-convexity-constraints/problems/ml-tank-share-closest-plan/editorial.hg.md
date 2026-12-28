## Samasya

**Har din ke liye aise hisse nikalo jo negative na hon, jinka jod tank ke barabar ho aur jo plan ke sabse paas hon.**

```text
Input             Output
1                 4.000000000 0.000000000 2.000000000
2 3               1.500000000 0.000000000 0.500000000
6.00 2.00
5.00 1.00 3.00
4.00 -1.00 3.00
```

Din 2 par level 2.5 hai: plans 4 aur 3 usse 1.5 aur 0.5 upar hain, jinka jod 2 litre hai, aur -1 uske neeche hai.

## Samasya samjho

- Tank plan se bada ho sakta hai: tab level negative hota hai aur sabko zyada milta hai.
- Negative plan aam baat hai, aur aise khet ko bhi paani mil sakta hai.
- Hisse kheton ke kram mein hi rehte hain.

> **Note:** Training mein probabilities ki row ko sahi rakhne ke liye yahi step budget 1 ke saath lagta hai.

## Hal tak pahuncho

### Example 1: ek chhota din

Plan 6, 1, 4 aur budget 5. Ghatta kram 6, 4, 1 hai aur running sums 6, 10, 11. Values hain (6 - 5) / 1 = 1, (10 - 5) / 2 = 2.5 aur (11 - 5) / 3 = 2. Sabse badi 2.5 hai, isliye hisse 3.5, 0 aur 1.5 hain, aur unka jod 5 hai.

**Kyun ye example?** Sahi value beech mein hai, isliye aadat se pehla ya aakhri `k` lena kaam nahi karta.

### Brute force

Level ki range ko lagbhag 200 baar aadha karo aur har baar row jodo. Jawab sahi hai, par kaam zaroorat se bahut zyada hai. Har `k` ke liye naya jod karna 50,000 ki row par 2.5 billion steps leta hai.

### Optimal

Agar do kheton ko paani milta hai, to ek se doosre ko thoda dena fayda nahi de sakta, isliye dono barabar maatra se alag hain. Yaani har hissa `plan - level` hai, 0 par kata hua. Kisi bhi `k` ke liye, sabse bade `k` plans asli level ke upar zyada se zyada budget jitna dete hain, isliye (unka jod minus budget) / `k` asli level se upar kabhi nahi jaata. Paani paane wale kheton ki asli ginti par wo barabar hota hai. Isliye level `k` ki sab values mein sabse badi hai, jo sorted row aur running sum se milti hai.

## Code likho

Input padho, `share_tank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · d · log d) hai aur extra space O(m · d) hai.

Aam galti: Sab kheton se ek baar barabar ghatana aur negative ko 0 kar dena. Is kaatne se paani badh jaata hai, isliye jod zyada ho jaata hai.

**Har din ka ek level tay karta hai ki kis khet ko paani milega aur kitna.**
