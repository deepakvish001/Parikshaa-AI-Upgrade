Ek lab ne mitti ki photos par chhota model train kiya. Lab mein wo laal mitti ko sahi pehchanta hai. Khet wali app mein, unhi weights ke saath, wo laal mitti ko clay bolta hai. Review ab ek function par aa gaya hai, jo photos taiyaar karta hai.

**Use kya karna chahiye.** `photos` ek integer array hai, shape `(b, h, w, 3)`: `b` photos, `h` rows, `w` columns, aur har pixel ki **blue, green, red** values 0 se 255 tak, isi order mein, jaise camera deta hai. `mean` aur `std` mein teen-teen numbers hain, **red, green, blue** ke liye, isi order mein, jaise lab ne likhe the.

Model ko float array chahiye, shape `(b, 3, h, w)`: har photo ke liye pehle poora red plane, phir green, phir blue. Colour $c$ ki pixel value $v$ ban jaati hai

$$z = \frac{v / 255 - m_c}{s_c}$$

jahan $m_c$ usi colour ka mean hai aur $s_c$ usi colour ka failaav (`std`).

**Kya dikh raha hai.** Output ki shape sahi hai. Laal mitti ki photo mein green plane lab ke numbers se aakhri digit tak milta hai, par red aur blue plane nahi milte. Purani settings mein, jahan teeno colours ka mean aur failaav ek jaisa tha, sab kuch milta tha.

Program chalta hai. **Pata karo kya galat hai aur `prepare_photos(photos, mean, std)` ko theek karo.** Inputs ko mat badalna. Baaki program sahi hai.
