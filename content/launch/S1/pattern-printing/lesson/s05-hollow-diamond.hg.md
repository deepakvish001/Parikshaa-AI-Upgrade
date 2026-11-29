**Hollow square.** n = 4 ke liye har row 4 characters chaudi hai, par character star sirf **border** par hai:

```text
****
*  *
*  *
****
```

Har cell (i, j) par jao aur ek sawaal poochho: kya ye border par hai? Cell border par hai agar wo pehli row, aakhri row, pehle column **ya** aakhri column me ho:

`i == 1 || i == n || j == 1 || j == n`

Haan to `"*"` chhaapo; nahi to `" "` chhaapo. Yahi Udaharan 4 hai. Andar ke spaces trailing spaces nahi hain, kyunki har row column n me star par khatam hoti hai. Yahan `||` use karo, `&&` nahi: `&&` ke saath cell ko ek saath pehli row **aur** aakhri row me hona padta, isliye lagbhag kuch nahi chhapta.

**Diamond.** Diamond ek pyramid hai jiske neeche ulta pyramid hai. n = 3 ke liye:

```text
  *
 ***
*****
 ***
  *
```

Do bahar wale loops likho, ek ke baad ek. Pehla i ko 1 se n tak chalata hai, bilkul pyramid jaisa. Doosra i ko n − 1 se neeche 1 tak chalata hai, **wahi** formulas ke saath: n − i spaces aur 2i − 1 stars. Beech wali row ek hi baar chhapti hai, isliye diamond me 2n − 1 rows hain.

Border test doosri hollow shakalon par bhi chalta hai. Hollow pyramid har row me sirf pehli aur aakhri star wali jagah par star chhaapta hai, aur poori aakhri row.
