Aisi list design karo jo apni sabse nayi entry undo kare aur sabse badi bhi hata sake.

Dukaan ke counter par bill ek-ek line type hota hai, har line me ek price.

- `add(price)`: bill ke end me ek line jodo. Lautao ki ab bill par kitni lines hain.
- `undo()`: bill par bachi **sabse nayi** line hatao. Uski price lautao.
- `strikeCostliest()`: sabse badi price wali line hatao. Aisi kai lines hon to wo hatao jo **pehle** judi thi. Uski price lautao.

Bill khaali ho to `undo` aur `strikeCostliest` `0` lautate hain.

**Class `BillPad` likho**, constructor `BillPad()` aur ye teen methods ke saath. Kisi call me poora bill nahi padhna. Python aur C me aakhri method `strike_costliest` hai (C me `pad_new` bhi).
