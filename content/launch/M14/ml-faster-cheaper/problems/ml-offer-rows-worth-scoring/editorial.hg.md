## Samasya

**Har customer ke k sabse achhe offers dhoondo, aur gino ki dhyaan se chalne par kitni rows ka score nikalta.**

```text
Input     Output
1         0 2 3
4 2 2 2   0 3 4
3 0
0 5
2 2
1 0
2 1
0 -1
```

Customer (2, 1) ke liye teen rows ki limit aakhri sabse chhote score 6 tak pahunchti hai aur aakhri row ki nahi; (0, -1) ke liye rakha hua sabse chhota score 0 hai, jahan har limit pahunchti hai.

## Samasya samjho

- Limit customer ki lambai guna row ki lambai hai.
- Barabar matlab kam nahi: jo row sirf barabar ho sakti hai uska score bhi nikalta hai, kyunki uska number chhota ho sakta hai.
- Sabse chhota rakha score zero ya neeche ho to chaal kabhi nahi rukti.

> **Note:** Score disha par bhi tika hai, isliye sabse zyada bachat tab hai jab kuch rows baaki se bahut lambi hon. Lagbhag ek lambai ki rows mein bachat na ke barabar hai.

## Hal tak pahuncho

### Example 1: ek customer, chaar offers

Lambaiyan 10, 6, 5, 2, customer ki lambai 1, k = 1, scores 4, 5, 3, 2. Pehli row ke baad sabse chhota 4 hai aur agli limit 6: aage badho. Ab sabse chhota 5 hai aur agli limit 5, kam nahi: aage badho. Agli limit 2 hai: ruko. Teen rows ka score nikla.

**Kyun ye example?** Isme doosri jagah par behtar row hai aur teesri par barabar limit.

### Brute force

Python mein ek ek row chalo. 20,000 rows aur 2,000 customers par ye 40 million dheeme steps ho sakte hain.

### Optimal

Limits girti hain aur rakha hua sabse chhota score badhta hai, isliye sach hua check sach hi rehta hai. Sabse lambi rows ke block ka score ek saath nikaalo, aur use dugna karo jab tak ant par check sach na ho. Tab k-va score W aakhri hai. Rukne se pehle ki har row ki limit kam se kam W hai: warna W dene wali k rows sab pehle aa chuki hotin aur chaal ruk chuki hoti. Isliye `looked` un rows ki ginti hai jinki limit kam se kam W hai, ek binary search se. Exact rehne ke liye poore numbers ke squares ki tulna karo.

## Code likho

Input padho, `best_offers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + m · n · d) at worst, far less when the limit stops the walk early hai aur extra space O(n · d) hai.

Aam galti: Negative sabse chhote score ka square lena. Tab -50 bhi 50 jaisa lagta hai aur ginti kam aati hai.

**Jo limit sirf girti hai aur jo lakshya sirf badhta hai, wo ek hi baar milte hain, isliye bade kadmon mein dhoondo.**
