## Samasya

**Training ke aise din chuno jinse khoya paisa aur training ka paisa milkar sabse kam ho, limit aur gap ke andar.**

```text
Input         Output
2             46 2 1 3
4 1 2 2       5 1 2
1 3 6 10 15
2 2 5 5
9 9 12 9
3 0 2 2
0 4 9
1 1 1
1 1 1
```

Do trainings, din 1 aur 3 par, 18 leti hain aur nuksaan 28 par rakhti hain, kul 46.

## Samasya samjho

- `loss` model ki age se padha jaata hai, din se nahi.
- Abhi wale model ki bhi age hai, isliye wo bhi jaldi wali pehli training rokta hai.
- Barabari par kam trainings jeetti hain, phir pehle wale din.

> **Note:** "Har Monday train karo" jaisa fixed niyam nahi dekhta ki kuch din bheed wale hain aur kuch trainings sasti.

## Hal tak pahuncho

### Example 1: ek bheed wala din

`loss` 0 2 5 9 14, `load` 1 1 4 1, har `price` 4, `start` 1, `gap` 1 lo, do trainings allowed. Bina training 57 lagta hai. Ek training, bheed wale din 2 par: usse pehle 7 ka nuksaan, 4 diye, baad mein 2 ka nuksaan: 13. Din 0 aur 2 se 12 milta hai, aur 1 aur 2 se bhi; jawab list 0, 2 hai.

**Kyun ye example?** Ek training lagbhag saara kaam kar deti hai, aur baaki tie ka niyam tay karta hai.

### Brute force

Dinon ke saare set aazmao. 20 dinon par ye ek million plans hain; 500 par ye kabhi khatam nahi hoga.

### Optimal

Training ke baad beeta hua bhool jaata hai. Running sums se ek table banao: din `d` par trained model din `e` se theek pehle tak kitna khota hai. `k` trainings baaki hon to din `d` ke baad ki sabse kam cost table + `e` ka price + `e` ke baad ek kam training wali sabse kam cost ka minimum hai. `k` = 0 se upar jao, chunaav yaad rakho, aur abhi wale model ki apni row se shuru karo. Barabari par pehla sabse chhota din sahi list deta hai.

## Code likho

Input padho, `training_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit · n^2) hai aur extra space O(n^2) hai.

Aam galti: Extra nuksaan price se upar jaate hi train kar dena. Use nahi dikhta ki kal sasta hai ya zyada bheed wala.

**Sirf ye poochho ki aakhri training kab thi, baaki jawab table se lo.**
