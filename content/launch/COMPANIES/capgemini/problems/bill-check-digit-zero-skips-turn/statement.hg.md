Ek kirana dukaan bill print karti hai. Typing ki galti pakadne ke liye wo har bill number `x` ke ant me ek **check digit** lagati hai.

`x` ke digits **right se left** padhe jaate hain. Har **non-zero** digit ko baari-baari se weight milta hai: `1`, `2`, `3`, phir se `1`, `2`, `3`, aur aise hi aage. Digit `0` ko koi weight nahi milta aur wo **apni baari bhi kharch nahi karta**: agle non-zero digit ko wahi weight milta hai jo intezaar me tha.

Har non-zero digit ko uske weight se guna karo. Agar product do digit ka hai, to use un **do digits ke sum** se badal do (jaise `21` ban jaata hai `3`). In sab values ko jodo, ye `s` hai.

**Check digit 0 se 9 tak ka sabse chhota digit `d` hai jisse `s + d`, 10 ka multiple ban jaye.** `t` bill numbers me se har ek ke liye ise nikaalo.

Function `checkDigit(x)` likho (Python aur C me: `check_digit`) jo `d` lautaye.
