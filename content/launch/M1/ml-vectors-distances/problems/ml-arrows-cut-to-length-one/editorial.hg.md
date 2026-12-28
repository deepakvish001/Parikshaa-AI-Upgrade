## Samasya

**Table ki har row ko bina ghumaye lambai 1 do, aur zeros ki rows ko waise hi rehne do.**

```text
Input         Output
2             0.600000 0.800000
3 2           0.000000 0.000000
3.0 4.0       0.000000 -1.000000
0.0 0.0       0.333333 0.666667 0.666667
0.0 -2.0
1 3
1.0 2.0 2.0
```

Teer 3, 4 ki lambai 5 hai, aur 5 se divide karne par 0.6 aur 0.8 milte hain.

## Samasya samjho

- Har row apni lambai se divide hoti hai, poori table ki ek lambai se nahi.
- Sign wahi rehte hain, kyunki lambai kabhi negative nahi hoti.
- Sirf theek zeros ki row zero rehti hai; chhota sa teer bhi lambai 1 tak kheencha jaata hai.

> **Note:** Is step ke baad same mix wale do print ek hi row ban jaate hain, chahe wo kitne bhi gehre the.

## Hal tak pahuncho

### Example 1: do ink wale do print

Rows 6, 8 aur 0, -5 hain. Squares ka sum 100 aur 25 hai, isliye lambaiyan 10 aur 5 hain. Divide karne par 0.6, 0.8 aur 0, -1 milte hain.

**Kyun ye example?** Dono rows ki lambai alag hai, isliye ek common number dono ko theek nahi kar sakta.

### Brute force

Rows par loop chalao, squares jodo, root lo aur har number ko baari baari divide karo. Plain Python mein ye lagbhag `2 · n · d` chhote steps hain.

### Optimal

Har row mein squares jod kar saari lambaiyan ek saath nikaalo. Unhe `n` rows ke column ki tarah rakho, taaki NumPy har row ko uski apni lambai se milaye. Jahan lambai 0 hai wahan 1 rakho, phir table ko divide karo.

## Code likho

Input padho, `cut_to_one` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d) hai aur extra space O(n · d) hai.

Aam galti: Zero se bachne ke liye har lambai mein chhota sa number jodna. Gehra print mushkil se badalta hai, par bahut halka print 1 se chhota reh jaata hai.

**Lambai ek karne se direction bachti hai aur zor bhool jaata hai.**
