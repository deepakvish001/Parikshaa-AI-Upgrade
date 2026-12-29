## Samasya

**Do hisaab jo sirf ek jaise dikhte hain unhe alag karo, aur jo rule sach mein common hai use ek karo.**

```text
Input        Output
5            15
library 10   15
mess 10      75
library 15   60
mess 40      0
library 3
```

Dono desk 10 din ke 14 rupaye lete hain aur 15 maangte hain. 15 din par library 50 jodti hai aur 74 banta hai. Mess 60 par rukta hai, jo pehle se 5 ka multiple hai.

## Samasya samjho

- Rate librarian badalta hai, free din mess manager, rounding warden. Teen wajah hain, isliye teen jagah.
- 60 ki limit mess ki hai aur cash rule se pehle lagti hai.
- Step kabhi bhi badal sakta hai, isliye desk fine ke waqt hi poochta hai.

> **Note:** DRY knowledge ke baare mein hai, ek jaisi dikhne wali lines ke baare mein nahi.

## Hal tak pahuncho

### Example 1: hostel jo 20 par round karta hai

Step 20 karo aur rate 4. 8 din late book ke 5 guna 4, yaani 20 lagte hain, aur 20 maange jaate hain. Mess mein 8 din ke 5 guna 2, yaani 10 lagte hain, aur 20 maange jaate hain. Ab step 1 ho jaata hai. Library 20 maangti hai, mess 10.

**Kyun ye example?** Thodi der ke liye jawab ek the, par unke peeche ke rule kabhi ek nahi the.

### Brute force

`LateFee` rakho aur use flag do: kaun sa desk, limit hai ya nahi, 50 judega ya nahi. Har flag ek `if` hai jo doosra desk bhi dhota hai, aur rounding phir bhi do jagah hai.

### Optimal

Har desk apna chhota hisaab aur apne number rakhta hai. Dono ko wahi `cash` object milta hai aur dono `payable` par khatam hote hain. Warden ek `RoundUp` badalta hai, aur dono desk turant uske saath chalte hain.

```text
   LibraryDesk                         MessDesk
    fine(days), setRate(rate)           fine(days), setFreeDays(days)
    own sum: rate, 50 after 14          own sum: free days, 60 at most
            \                              /
             \  1                      1  /
              v                          v
              «interface» CashRule  payable(amount)
                   ^               ^
                   |               |
                RoundUp <------ Counter (the program's own)
                setStep(step)
```

## Code likho

Ek `LibraryDesk` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a fine hai aur extra space O(1) hai.

Aam galti: Shakal dekhkar jodna: dono desk ka ek common rate. Tab library ka naya daam mess ke bill par dikhne lagta hai.

**Jo ek wajah se badalta hai use jodo, aur jo do wajah se badalta hai use alag rakho.**
