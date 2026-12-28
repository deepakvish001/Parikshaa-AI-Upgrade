Ek city map deewar par ek pin se laga hai. Uski jagahein points (x, y) hain. Map pehle **stretch** hota hai aur phir **ghoomta** hai, aur dono waqt pin apni jagah par rehti hai:

- stretch pin se har doori ko x ki taraf `sx` guna aur y ki taraf `sy` guna karta hai
- phir stretch hua map pin ke chaaron taraf `degrees` ghoomta hai, anticlockwise (negative ho to clockwise)

$$R = \begin{bmatrix} \cos a & -\sin a \\ \sin a & \cos a \end{bmatrix}$$

Yahan $a$ radians mein angle hai aur $R$ wo table hai jo point ko (0, 0) ke chaaron taraf ghumata hai.

Iska program taiyaar hai, par office use ek note ke saath wapas bhejta hai:

- "Pin (0, 0) par ho aur dono stretch 1 hon to sab theek hai."
- "Koi aur pin: pin ke neeche ki jagah khud hil jaati hai."
- "`sx` aur `sy` barabar na hon: do sadkein, ek x ki taraf aur ek y ki taraf, 30 degrees ghoomne ke baad right angle par nahi miltin. Asli map par milti hain."

**`turn_about_pin(points, pin, stretch, degrees)` ko theek karo.** `points` ek `(n, 2)` float array hai, `pin` mein pin ke do numbers hain, `stretch` mein `sx` aur `sy`. Naye points `(n, 2)` array mein return karo, usi kram mein. Inputs ko mat badalna.
