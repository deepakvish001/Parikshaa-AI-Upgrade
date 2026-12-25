Ek dukaan poora bill ek hi line mein likhti hai, jaise `rice+dal+soap`. Line mein zyada se zyada `cap` characters aa sakte hain, end mark gine bina.

**`int addItem(char *bill, const char *item, int cap)` likho.** `item` ko `bill` ke ant mein jodo. Agar `bill` mein pehle se kuch hai, to item se pehle ek `+` lagao. Agar naya bill `cap` se lamba ho jaata, to **kuch mat** badlo aur `0` return karo. Warna jodo aur `1` return karo.

Ek reject hua item aage walon ko nahi rokta: chhota item phir bhi fit ho sakta hai. `bill` ke peeche wale array mein `cap + 1` bytes ki jagah hai; unke aage koi byte mat likho.
