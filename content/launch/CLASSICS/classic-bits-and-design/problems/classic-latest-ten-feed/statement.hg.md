Ek hostel me chhote notices ka app hai. Usme `n` students hain, number `1` se `n`. Shuru me koi kisi ko follow nahi karta aur koi notice nahi hai. Notices ko poore hostel me post hone ke kram se `1, 2, 3, ...` number milta hai.

**Events ko kram se chalao, aur screen ki har jhalak ka jawab do.**
- `1 a`: student `a` naya notice post karta hai.
- `2 a b`: `a`, `b` ko follow karta hai. Agar `a` pehle se `b` ko follow karta hai, ya `a = b`, to kuch nahi badalta.
- `3 a b`: `a`, `b` ko follow karna band karta hai. Agar `a`, `b` ko follow nahi karta, to kuch nahi badalta.
- `4 a`: `a` screen dekhta hai. `a` ke aur un students ke jinhe `a` **abhi** follow karta hai, unke **10 sabse naye notices** ke numbers print karo, sabse naya pehle. 10 se kam hain to saare print karo, aur ek bhi nahi to `-1`.

Kisi ko follow karne par uske purane notices bhi dikhte hain, aur unfollow karne par uske saare notices chhup jaate hain.

Function `feed(n, events)` likho jo har jhalak ke liye ek list lautaye.
