Tanvi apne college fest **Utsav** ka sign-up page bana rahi hai. Har student ek password chunta hai, aur page ko turant batana hai ki wo kaafi strong hai ya nahi. Password **strong** hai jab paanchon rules sach hon:

1. uski length **kam se kam 8** ho;
2. usme kam se kam ek **capital letter** (`A`-`Z`) ho;
3. usme kam se kam ek **small letter** (`a`-`z`) ho;
4. usme kam se kam ek **digit** (`0`-`9`) ho;
5. usme kam se kam ek **special symbol** ho, yaani in 8 me se ek: `!@#$%^&*`.

Agar password strong hai, to `STRONG` print karo. Agar nahi, to page sirf **pehla tootne wala rule** dikhata hai, upar wale kram me: `SHORT`, `NO_UPPER`, `NO_LOWER`, `NO_DIGIT` ya `NO_SPECIAL`.

Tumhe `t` passwords milte hain. **Har ek ke liye `STRONG` ya us pehle rule ka naam print karo jo wo todta hai.**

Function `checkPassword(p)` likho. Ise ek password milta hai aur ye chhe me se ek shabd lautata hai. Iske aas-paas ka program passwords padhta hai aur tumhara function jo lautaye wo print karta hai.

Password me symbols `-`, `_` aur `.` bhi ho sakte hain. Ye allowed hain, par ye special symbols **nahi** hain. Jo password kai rules todta hai, use bhi sirf ek shabd milta hai: list ka pehla rule.
