Ek station computer par late train ke bahut saare din chala kar dekhna chahta hai. Uske model mein deri $X$ kabhi 0 minute se kam nahi hoti, chhoti deri aam hai aur lambi deri kam hoti hai. Mark $x \ge 0$ ke liye, deri zyada se zyada $x$ minute hone ka chance hai

$$F(x) = 1 - e^{-x / \text{mean}}$$

Yahan $e$ matlab 2.71828… aur `mean` minutes mein average deri hai. $x < 0$ ke liye chance $F(x) = 0$ hai.

Computer sirf **saade draws** bana sakta hai: 0 se 1 tak barabar phaile hue numbers. Station ka niyam ye hai: draw $u$ us deri $x \ge 0$ ke liye khada hai jiske liye $F(x) = u$ ho.

**`late_minutes(draws, marks, mean)` likho.** `draws` aur `marks` 1-D float arrays hain, dono ki lambai alag ho sakti hai, aur `mean` ek number hai. Do arrays return karo:

1. har draw ke liye wo deri jiske liye draw khada hai, minutes mein;
2. har mark $x$ ke liye chance $F(x)$. Mark negative bhi ho sakta hai (train pehle aa gayi).

Inputs ka kram wahi rakho aur unhe mat badlo. Function ke aas paas ka program cases padhta hai aur result print karta hai.
