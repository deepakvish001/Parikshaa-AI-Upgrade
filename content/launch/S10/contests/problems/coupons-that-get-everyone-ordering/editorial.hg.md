## Samasya

**Doston ke tree par coupons ka sabse sasta set chuno jisse order sab tak pahunch jaye.**

```text
Input      Output
4          7
2 1 1 1
10 3 4 5
1 2
1 3
1 4
```

Resident 1 do doston ka intezaar karta hai. Leaves ek dost ka, to wo uske baad muft me aa jaate hain. Leaves 2 aur 3 ke coupons 7 ke hain aur sab shuru ho jaata hai.

## Samasya samjho

- `t[i]` batata hai ki kitne dost order karein tab resident `i` khud order karta hai.
- Coupon doston par depend nahi karta; bas `c[i]` lagta hai.
- Dostiyon me cycle nahi hai, to ye tree hai.

> **Note:** Do dost ek doosre ka intezaar karke dono order nahi kar sakte. Kisi ko pehle karna padta hai, to har dosti ki time me ek disha hai.

## Hal tak pahuncho

### Example 1: do siron ke beech ek resident

Line 1, 2, 3 lo jiski zarooratein 1, 2, 1 aur kharche 6, 20, 5 hain. Resident 2 ko bina coupon ke dono sire pehle chahiye, kharcha 11. Resident 2 ka coupon 20 ka hai aur phir dono sire aa jaate hain. To jawab 11 hai.

**Kyun ye example?** Sire resident 2 ke baad muft aa sakte the, phir bhi unse shuru karna sasta hai.

### Brute force

Coupons ke saare sets try karo aur orders phailne do. 40000 residents ke liye sets bahut zyada hain.

### Optimal

Tree ko root karo. Resident `v` ke liye `alone` nikalo, yani subtree ka kharcha jab parent `v` ke baad order kare, aur `helped`, jab parent pehle kar chuka ho. `v` se pehle order karne wale bachche ka kharcha `alone` hai, aur `v` ke baad wale ka `helped`. Coupon ke saath `v` `c[v]` deta hai aur har bachcha `helped` hai. Bina coupon ke use `t[v]` pehle wale dost chahiye, parent help kare to ek kam. Saare bachchon ko `helped` lo, phir `alone - helped` ki sabse chhoti zaroori values jodo. Sorting se O(n log n). Jawab root ka `alone` hai.

## Code likho

Input padho, `cheapestCoupons` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:coupons-that-get-everyone-orde-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: parent aur bachche ko ek doosre ka help maan lena. Jo pehle order karta hai wahi doosre ki help karta hai.

**Jab dost ek doosre ka intezaar karein, to har edge par tay karo ki pehle kaun jaata hai.**
