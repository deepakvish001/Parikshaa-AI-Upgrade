## Samasya

**Poore din ka record use karke batao ki har pooche gaye ghante mein thela kahan tha aur har move kitni baar hua.**

```text
Input           Output
1               0.675000 0.325000
2 2 2 2         0.250000 0.750000
0.5000 0.5000   0.225000 0.450000
0.8000 0.2000   0.025000 0.300000
0.4000 0.6000
0.9000 0.1000
0.2000 0.8000
0 1
-1 -1
0 1
```

Ghante 1 ka snack 1 jagah 1 ki taraf ishaara karta hai, aur jagah 1 par zyada tar jagah 1 se hi aate hain. Isliye baad wala ghanta, ghante 0 mein jagah 0 ka chance 0.818182 se 0.675 kar deta hai.

## Samasya samjho

- `spot` ki har row ka sum 1 hai, aur poore `moves` ka sum `n - 1`.
- Dost ka dekhna aas paas ke ghanton ko bhi badalta hai.

> **Note:** Aise model ko seekhne wale step ko yahi do tables chahiye hoti hain.

## Hal tak pahuncho

### Example 1: dekhna jo peeche tak asar kare

Do jagah, dono ka start 0.5, thela 0.9 se wahin rukta hai, aur snacks kuch nahi batate. Dost ghante 1 mein jagah 1 dekhta hai. Ghante 0 par past 0.5 aur 0.5 hai. Future jagah 0 se 0.1 aur jagah 1 se 0.9 hai. Products 0.05 aur 0.45 ban jaate hain 0.1 aur 0.9.

**Kyun ye example?** Ghante 0 ki apni koi khabar nahi, phir bhi uska jawab ab aadha aadha nahi hai.

### Brute force

Jagahon ki har list ko tolne mein `S` ki power `n` steps lagte hain, lagbhag 15 ghanton se zyada par namumkin.

### Optimal

Ek tay ghante aur jagah par past aur future sirf wahin milte hain, isliye sab lists ka sum do sums ka product hai. Aage ki chaal past table bharti hai aur peeche ki chaal future table, har ghante ek matrix step mein. Dono ko har ghante ke ek hi total se divide karne par wo 1 ke paas rehte hain, aur phir `past * after` ko aur divide nahi karna padta. Jode ke liye move aur agla snack dono tables ke beech aate hain, aur ek matrix product saare ghante jod deta hai.

## Code likho

Input padho, `look_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n S^2) hai aur extra space O(n S) hai.

Aam galti: Jode mein agle ghante ka snack chhod dena. Future table us ghante ke baad se shuru hoti hai, isliye use abhi tak kisi ne nahi gina.

**Past guna future, total se divide: yahi baad mein peeche dekhkar lagaya andaaza hai.**
