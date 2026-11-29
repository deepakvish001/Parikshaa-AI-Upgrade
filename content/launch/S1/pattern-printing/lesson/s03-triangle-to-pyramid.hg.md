**Inverted triangle.** Right triangle ko ulta kar do. n = 4 ke liye rows me 4, 3, 2 aur 1 stars hain. Ginti har row me 1 ghatti hai aur n se shuru hoti hai, isliye formula n − i + 1 hai. Jaancho: row 1 se 4 milta hai, row 4 se 1. Yahi Udaharan 2 hai.

**Right-aligned triangle.** Right triangle ko daayein kinare tak dhakelo. Ab har row spaces se shuru hoti hai: row i me n − i spaces, phir i stars, isliye har row n chaudi hai. Ise aap hands-on task me likhoge.

**Pyramid.** n = 4 ke liye:

```text
   *
  ***
 *****
*******
```

| row i | spaces | stars |
|---|---|---|
| 1 | 3 | 1 |
| 2 | 2 | 3 |
| 3 | 1 | 5 |
| 4 | 0 | 7 |

Spaces har row me 1 ghatte hain aur 0 par khatam hote hain: **n − i**. Stars 1 se shuru hote hain aur har row me 2 badhte hain: **2i − 1**. Isliye aakhri row 2n − 1 chaudi hai. Code me do andar wale loops ek ke baad ek hain, pehle spaces; ye neeche dry run me Udaharan 5 hai.

**Bilkul sahi chhaapo.** Pehle star se **pehle** ke spaces tasveer ka hissa hain. Unhe chhod do to pyramid left triangle ban jaata hai: wrong answer. Aakhri star ke **baad** ke spaces alag hain, kyunki wo kisi ko dikhte nahi. Bahut se judges line ke ant ke spaces ko ignore karte hain, par kuch strict judges unhe ginte hain, aur statement batata hai kaunsa. Isliye aadat banao: formula jitne leading spaces de wo chhaapo, phir stars, phir newline, aur aakhri star ke baad kuch nahi.
