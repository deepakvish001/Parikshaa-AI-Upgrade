Ek task kehta hai: agar koi cell 0 hai, to uski poori row aur column 0 kar do. Jaal ye hai ki scan karte-karte zeros likh do. Tab naya 0 purane jaisa dikhta hai aur aur bhi rows aur columns saaf kar deta hai.

Safe tareeke me 2 phases hain: pehle saaf karne wali rows aur columns **dhoondho**, phir unhe **saaf** karo. 2 arrays `zeroRow[n]` aur `zeroCol[m]` ke saath iska kharcha O(n + m) extra memory hai.

O(1) extra memory ke liye wo flags grid ke andar hi rakho. Row 0 column flags rakhti hai, aur column 0 row flags. Row 0 aur column 0 ko bhi apne flags chahiye, to unke liye hum 2 booleans rakhte hain:

```text
row0 = row 0 has a 0;  col0 = column 0 has a 0
for i >= 1, j >= 1:  if a[i][j] == 0:  a[i][0] = 0, a[0][j] = 0
for i >= 1, j >= 1:  if a[i][0] == 0 or a[0][j] == 0:  a[i][j] = 0
if row0: clear row 0
if col0: clear column 0
```

Kram zaroori hai. Doosra loop row 0 aur column 0 ke flags padhta hai, to unhe aakhir me saaf karo. Agar row 0 me 0 hai aur tum use pehle saaf kar do, to har `a[0][j]` 0 ho jaata hai, aur doosra loop poora grid mita deta hai.

1 nahi, 2 booleans kyun? Cell `a[0][0]` row 0 aur column 0 dono me baithi hai. Wo "row 0 me 0 hai" aur "column 0 me 0 hai" alag-alag nahi bata sakti.

**Worked example 4**, do sections neeche, ye ek hostel ki chhat ke solar panels ke liye karta hai.

> **Note:** "In place" ka matlab O(1) extra memory hai, ek pass nahi. Grid ko kuch baar padhna theek hai.
