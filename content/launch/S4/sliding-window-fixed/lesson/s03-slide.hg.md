Asli baat ye hai. Paas-paas ki do windows me sirf 2 values ka fark hota hai:

`sum(s + 1) = sum(s) + a[s + k] - a[s]`

Naya din `a[s + k]` aata hai. Purana din `a[s]` jaata hai. Beech ka sab wahi rehta hai.

To plan ke 2 hisse hain:

1. **Build** karo pehli window: `a[0]` se `a[k - 1]` tak jodo. Ye k additions hain.
2. **Slide** karo: `i` ke liye k se n - 1 tak, `sum += a[i] - a[i - k]` karo. Is line ke baad window `a[i - k + 1 .. i]` hai.

Har slide 2 operations hai, to total k + 2(n - k) hai, jo **O(n)** hai. Extra memory O(1) hai.

**Worked example 1** Ravi ke 10 dinon par k = 4 ke saath dono tareeke chalata hai. Dono din 6 se 3163 rupaye paate hain. Dheema tareeka 28 additions karta hai, slide 16. Yahan fark chhota dikhta hai. n = 2·10^5 aur k = 10^5 ke liye ye 10^10 banaam lagbhag 3·10^5 hai.

Average ke liye naya idea nahi chahiye. k dinon ka sabse achha average sabse achhe sum ko k se bhaag dena hai, kyunki har window ka k ek hi hai. Program paise ko integers me rakhta hai aur paise me hisaab karke 790.75 print karta hai.

> **Note:** `best` ko pehli window ke sum se shuru karo, 0 se nahi. Ghaate ho to har window negative ho sakti hai, aur 0 galat jawab hoga.
