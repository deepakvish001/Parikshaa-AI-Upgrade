## Samasya

**Loaded dice se khele games ke averages ko fair dice ke averages mein badlo, aur batao ki sach mein kitne games ginte hain.**

```text
Input                     Output
1                         3.000000000 3.000000000 1.000000000
2 4
-1000 -1000 -inf -1000
-2000 -2000 -1000 -2000
3 6 9 0
1 0 5 2
```

Log weights 1000, 1000, minus infinity aur 1000 hain. Teen barabar weights aur ek zero, yaani teen games ka saada mean.

## Samasya samjho

- `values` ki rows cheezein hain, columns games hain; weights columns ke saath chalte hain.
- Weight 0 theek hai: wo game dono sums se bahar rehta hai.
- $E$ 1 aur `n` ke beech hota hai.

> **Note:** Chhota $E$ ek warning hai. 1,000 games hon aur $E$ = 3, to mean utna hi kachcha hai jitna teen fair games ka.

## Hal tak pahuncho

### Example 1: teen games

Log weights 0, 0 aur $\log 2$ lo, yaani weights 1, 1, 2, aur values 4, 8, 6. Weighted sum 4 + 8 + 12 = 24 hai aur weights ka jod 4: mean 6. $E$ 16 / 6 hai, lagbhag 2.67, 3 se thoda kam.

**Kyun ye example?** Numbers haath se jaanchne jitne chhote hain, aur ek game double ginta hai.

### Brute force

Har game ka hissa alag se nikaalo, use har doosre game se compare karke. Ye safe hai, par 6,000 games par 36 million steps lagte hain.

### Optimal

Saare weights ko ek hi number se guna karo to donon fractions wahi rehte hain, kyunki wo kat jaata hai. Isliye `exp` se pehle sabse bada log weight ghatao. Sabse upar ka weight 1 ban jaata hai aur baaki 0 aur 1 ke beech hain. Jo 0 ban gaye wo itne chhote hain ki farq nahi padta. Phir `values @ weights` saare weighted sums ek saath deta hai.

## Code likho

Input padho, `fair_means` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n) hai aur extra space O(n) hai.

Aam galti: Seedhe difference par `exp` chalana. 1000 par wo infinite hai, -1000 par 0, aur division `nan` deta hai.

**Jab tak sabse bada log 0 na ho jaaye, logs mein hi raho.**
