Us function mein **bug dhoondho** jo model ke liye photos taiyaar karta hai.

`photos` `(b, h, w, 3)` shape ka integer array hai: `b` photos, `h` rows, `w` columns, aur har pixel ki **blue, green, red** values 0 se 255, isi order mein, jaise camera deta hai. `mean` aur `std` mein teen teen numbers hain, **red, green, blue** ke liye, isi order mein.

Model ko `(b, 3, h, w)` shape ka float array chahiye: har photo ke liye pehle poora red plane, phir green, phir blue. Colour $c$ ki pixel value $v$ banti hai

$$z = \frac{v / 255 - m_c}{s_c}$$

jahan $m_c$ usi colour ka mean aur $s_c$ uska spread (`std`) hai.

**Kya dikhta hai.** Output ka shape sahi hai. Laal mitti ki photo mein green plane aakhri digit tak milta hai, lekin red aur blue planes nahi. Purani settings mein, jahan teeno colours ka mean aur spread same tha, sab milta tha.

**Dhoondho kya galat hai aur `prepare_photos(photos, mean, std)` theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
