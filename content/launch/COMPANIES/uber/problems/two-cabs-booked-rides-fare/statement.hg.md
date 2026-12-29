Grid wale sheher me do cabs rides karti hain. **Dono cabs milkar zyada se zyada kitna total fare kama sakti hain?**

- `(x1, y1)` se `(x2, y2)` tak jaane me `|x1 − x2| + |y1 − y2|` minute lagte hain.
- Time `0` par cab 1 aur cab 2 apne-apne start point par hain.
- Ride `i` ka pickup point, drop point, ready time `E`, aakhri pickup time `L` aur fare `f` hai.
- Cab ride tabhi le sakti hai jab pickup par **`L` tak** pahunche. `E` se pehle pahunche to `E` tak rukti hai.
- Phir seedha drop point jaati hai aur wahin free hoti hai.
- Cab ek waqt me ek ride leti hai, har ride zyada se zyada ek cab karti hai, aur rides chhodi ja sakti hain.

Function `twoCabFare(cabs, rides)` likho (Python aur C me: `two_cab_fare`).
