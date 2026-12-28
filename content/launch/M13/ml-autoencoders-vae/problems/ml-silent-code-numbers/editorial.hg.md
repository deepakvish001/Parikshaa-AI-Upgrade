## Samasya

**Batch par har code number ki mean keemat nikalo aur batao kaunse numbers silent, stuck ya working hain.**

```text
Input         Output
1             0.500000 2
2 3 0.1 0.1   0.000000 0
1 0 2         2.000000 1
-1 0 2
0 0 0
0 0 0
```

Number 3 ki keemat sabse zyada hai, phir bhi wo kuch nahi batata: dono photos ke liye uska mean 2 hai.

## Samasya samjho

- Keemat aur state code number ki hoti hai, photo ki nahi.
- Pehle silent dekha jaata hai; uske baad hi means ka hilna.
- Line ke barabar value us se kam nahi hai.

> **Note:** Silent numbers wali galti ko posterior collapse kehte hain. Decoder ne unke bina kaam karna seekh liya hai.

## Hal tak pahuncho

### Example 1: ek code number, do photos

Means 1 aur 3 hain, dono log variance 0. Keemat 0.5 aur 4.5 hai, mean 2.5. Means ka mean 2 hai, isliye unka variance (1 + 1) / 2 = 1 hai. Dono lines 0.1 par hon to number working hai.

**Kyun ye example?** Keemat aur hilna do alag baatein hain, aur yahan dono apni line se upar hain.

### Brute force

Code numbers aur photos par loop chalao, keemat jodo, aur variance definition se nikalo. Seedhe Python mein ye `n * k` dheeme steps hain.

### Optimal

Log ratio ka mean (mean ka square + variance - 1 - log variance) ka aadha hai. Pehle log variance ko -20 se 10 ki range mein lao, phir exponential lo, taaki kuch overflow na ho. Axis 0 par average har code number ki ek keemat deta hai, `mu.var(axis=0)` hilna batata hai, aur do comparisons state dete hain.

## Code likho

Input padho, `listen_to_code` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * k) hai aur extra space O(n * k) hai.

Aam galti: Variance ki jagah standard deviation rakh dena. Standard curve ke liye dono 1 hain, isliye galti theek wahin nahi dikhti jahan log test karte hain.

**Jis number ki keemat nahi wo kuch nahi bolta, aur keemat dene wala bhi chup ho sakta hai.**
