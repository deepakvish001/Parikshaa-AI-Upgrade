Archive ke zyada notes training row se bahut chhote hain, isliye ek row mein kai notes bhare jaate hain. **Starter ka program yahi karta hai, aur usme bugs hain.** Wo kabhi crash nahi hota. Par training mein note ke pehle words aise guess hote hain jaise pichhla note bhi maayne rakhta ho, aur aisa model naya note kharab shuru karta hai.

**`fill_rows(notes, width)` ko theek karo.** `notes` 1-D integer arrays ki list hai, har ek mein 1 se `width` tak words. Har note aisa chalna chahiye jaise wo akela ho:

1. **Packing.** Notes ko diye gaye kram mein lo. Note pichhle note ke theek peeche jaata hai jab wo poora current row mein aa jaaye; warna wo nayi row shuru karta hai, aur purani row phir kabhi use nahi hoti. Jin jagahon ko koi note nahi bharta wo **khaali** hain.
2. **`tokens`**, shape `(R, width)`: words; khaali jagah par `0`. Number `0` ek asli word bhi hai.
3. **`places`**, shape `(R, width)`: apne hi note ke andar word ki jagah, 0 se; khaali jagah par `0`.
4. **`may_look`**, boolean, shape `(R, width, width)`: `may_look[r, i, j]` true hai jab row `r` ki jagah `i` jagah `j` ko dekh sakti hai: dono mein ek hi note ke words hon aur `j ≤ i`. Khaali jagah kuch nahi dekhti aur use koi nahi dekhta.
5. **`goals`**, shape `(R, width)`: usi note ka agla word, jo model ko guess karna hai; note ke aakhri word par aur khaali jagah par `-1`.

`tokens, places, may_look, goals` return karo. Do notes mein same words ho sakte hain, phir bhi wo do alag notes hain.
