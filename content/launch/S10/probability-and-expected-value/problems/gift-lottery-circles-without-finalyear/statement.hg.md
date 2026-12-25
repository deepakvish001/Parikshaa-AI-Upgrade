Hostel ke `n` students gift lottery karte hain. Aakhir me har student theek ek gift deta hai aur theek ek gift paata hai. Kisi ko apna hi naam bhi mil sakta hai.

Kuch parchiyan pehle se tay hain: agar `to_i` `0` nahi hai, to student `i`, student `to_i` ko gift deta hai. Baaki dene wale aur paane wale lottery se jode jaate hain: **tay parchiyon se mel khaane wali har poori jodi equally likely hai.**

Kisi student se gifts ke peeche chalo: aap wapas start par aate ho. Students ka aisa ghera ek **circle** hai. Kuch students final year me hain: unke liye `s_i` `1` hai, baaki ke liye `0`.

**Jin circles me ek bhi final-year student nahi, unki expected ginti nikalo**, modulo `998244353`. Jawab ek fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `freeCircles(to, s)` likho (Python aur C me: `free_circles`) jo ye value lautaye.
