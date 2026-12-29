Bill number `x` ka check digit nikaalo. Uske digits **right se left** padho. Har **non-zero** digit ko baari-baari weight milta hai: `1`, `2`, `3`, phir `1`, `2`, `3`, aur aise hi aage. Digit `0` ko koi weight nahi milta aur wo **apni baari bhi kharch nahi karta**.

Har non-zero digit ko uske weight se guna karo. Product do digit ka ho to use un **do digits ke sum** se badal do (jaise `21` ban jaata hai `3`). In sab ko jodo, ye `s` hai.

**Check digit 0 se 9 tak ka sabse chhota digit `d` hai jisse `s + d`, 10 ka multiple bane.** `t` bill numbers me se har ek ke liye nikaalo.

Function `checkDigit(x)` likho (Python aur C me: `check_digit`) jo `d` lautaye.
