Ek lab ko smooth curve ki slope ek point $x$ par chahiye, par wo sirf do readings lekar bhaag de sakti hai. Har reading $\varepsilon$ (`eps`) tak galat ho sakti hai, upar ya neeche. Do plans hain:

- **forward**: $x$ aur $x + h$ par reading lo, aur farq ko $h$ se bhaag do;
- **central**: $x - h$ aur $x + h$ par reading lo, aur farq ko $2h$ se bhaag do.

Bada $h$ bura hai kyunki readings ke beech curve mudti hai. Chhota $h$ bura hai kyunki reading ki galti chhote number se bhaag hoti hai. Lab ko curve ke second derivative ka sabse bada size $A$ (`m2`) aur third derivative ka sabse bada size $B$ (`m3`) pata hai. Tab slope ki galti forward plan mein kabhi isse zyada nahi hoti:

$$E_1(h) = \frac{A h}{2} + \frac{2 \varepsilon}{h}$$

aur central plan mein kabhi isse zyada nahi:

$$E_2(h) = \frac{B h^2}{6} + \frac{\varepsilon}{h}$$

Machine sirf $lo \le h \le hi$ rakh sakti hai.

**`best_gaps(eps, m2, m3, lo, hi)` likho.** Paanchon `float64` arrays hain, shape `(n,)`, har curve ki ek entry. Shape `(n, 4)` ka array return karo. Columns hain: allowed `h` jisme $E_1$ sabse kam hai, wo sabse kam $E_1$, allowed `h` jisme $E_2$ sabse kam hai, wo sabse kam $E_2$. Agar har `h` par error 0 hai to `h = lo` chuno. Inputs ko mat badalna.

Best `h` pehle pencil se nikaalo. Bahut saare `h` try karna utna exact nahi hota.
