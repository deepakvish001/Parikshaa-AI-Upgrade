Word-word karke best kuch lines rakhte hue sentences banao, aur chhoti lines ke unfair fayde ko theek karo.

**`best_lines(table, beam, longest, alpha)` likho.** Words 0 se $V-1$; word 0 **end word** hai, aur usko rakhne wali line finished hai. `table[a][b]` word $a$ ke theek baad $b$ ka log-probability hai; row 0 pehle word ke liye. Rows ka koi fixed jod zaroori nahi.

$L$ words (end word samet) wali line ka score:

$$\text{score} = \frac{1}{L^{\alpha}} \sum_{j=1}^{L} \text{table}[w_{j-1}][w_j], \qquad w_0 = 0$$

Ek khaali line se shuru. Ek **step**:

1. Har open line ki jagah uske $V$ lambe roop rakho. Finished lines apne score ke saath rehti hain aur compete karti hain.
2. In sab mein se `beam` best rakho, kam hon to saari.

Jab saari rakhi lines finished hon, ya `longest` steps ke baad ruko; tab open line jaisi hai waisi gini jaati hai.

Bada score behtar, **9 decimals tak round karke** compare karo. Barabar hon to word-word compare karo: pehli alag jagah par chhota word behtar.

**Rakhi lines best pehle, (words ki list, score) pairs mein return karo**, score bina rounding ke.
