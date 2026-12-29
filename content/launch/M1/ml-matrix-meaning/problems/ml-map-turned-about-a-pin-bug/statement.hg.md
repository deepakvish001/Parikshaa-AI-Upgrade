`turn_about_pin(points, pin, stretch, degrees)` ko theek karo taaki points pehle stretch hon aur phir pin ke gird ghoomein, aur pin wahin rahe.

Pehle stretch pin se har doori ko x me `sx` guna aur y me `sy` guna lamba karta hai. Phir nateeja pin ke gird `degrees` se anticlockwise ghumta hai (negative ho to clockwise). Angle $a$ radians me ho to ye table point ko (0, 0) ke gird ghumati hai:

$$R = \begin{bmatrix} \cos a & -\sin a \\ \sin a & \cos a \end{bmatrix}$$

Ready program me dikkatein:

- Pin (0, 0) par ho aur dono stretch 1 hon to sab theek.
- Koi aur pin ho to pin ke neeche wali jagah khud hil jaati hai.
- `sx` aur `sy` barabar na hon to x aur y ki do sadkein 30 degrees ghumane ke baad right angle par nahi milti. Milni chahiye.

**`turn_about_pin(points, pin, stretch, degrees)` theek karo.** `points` `(n, 2)` float array hai, `pin` me pin ke do numbers hain, `stretch` me `sx` aur `sy`.

**Naye points `(n, 2)` array me usi order me return karo.** Inputs ko mat badalna.
