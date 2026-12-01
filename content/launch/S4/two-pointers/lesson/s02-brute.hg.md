Sabse seedhe sahi jawab se shuru karo: har pair `(i, j)` aazmao jahan `i < j`.

```text
for i = 0 to n-1:
    for j = i+1 to n-1:
        if a[i] + a[j] == target: return (i, j)
return "no pair"
```

n(n-1)/2 pairs hain. Kabir ki 10 books ke liye ye 45 hain. 515 ke voucher par brute force 31 checks ke baad 240 + 275 dhoondhta hai. 505 ke voucher par koi pair nahi, to wo saare 45 check karta hai.

Code sahi hai, par ek tohfa bekaar jaata hai: list **sorted** hai, aur brute force iska kabhi use nahi karta.

Ye rahi key observation. Sabse sasti aur sabse mehngi book ko saath dekho. Maan lo unka jod target se kam hai. Sabse mehngi book sabse sasti book ka sabse bada partner hai jo use kabhi mil sakta hai. To sabse sasti book **kisi bhi** book ke saath target tak nahi pahunch sakti. Use hata sakte hain.

Ab maan lo jod target se zyada hai. Sabse sasti book sabse mehngi book ka sabse chhota partner hai. To sabse mehngi book **har** book ke saath bahut mehngi hai. Use hata sakte hain.

1 check, aur 1 book hamesha ke liye gayi. Yahi chhoti si baat O(n^2) ko O(n) bana deti hai.

> **Note:** Tez tareeka pata ho tab bhi pehle brute force likho. Wo random tests ke liye checker ban jaata hai.
