**Interviewer:** "Pehle tumne ek agla word chuna tha. Ab hamare railway station ko poore announcements chahiye. Ek chhota model batata hai ki kaunsa word pichhle word ke baad kitna achha baithta hai. Sirf ek line ke peeche mat jao: sabse achhi kuch lines saath lekar chalo. Ek chetavni: har word sum ko aur neeche le jaata hai, isliye chhoti lines aasani se jeet jaati hain. Hum iska sudhaar karte hain."

Words 0 se $V-1$ tak ke numbers hain. Word 0 **end word** hai: jis line mein wo aa gaya wo poori ho gayi. `table[a][b]` word $a$ ke theek baad word $b$ ki log-probability hai. Row 0 line ke pehle word ke liye hai. Rows ka jod kuch bhi ho sakta hai.

$L$ words wali line ka, end word ko bhi gin kar, score hai

$$\text{score} = \frac{1}{L^{\alpha}} \sum_{j=1}^{L} \text{table}[w_{j-1}][w_j], \qquad w_0 = 0$$

Ek khaali line se shuru karo. Ek **step** ye hai:

1. Har khuli line ki jagah uski $V$ lambi lines rakho, har agle word ke liye ek. Poori ho chuki lines apne score ke saath waise hi rehti hain aur nayi lines se muqabla karti hain.
2. In sab lines mein se `beam` sabse achhi rakho, ya sab, agar utni na hon.

Tab ruko jab rakhi hui har line poori ho chuki ho, ya `longest` steps ke baad. Jo line tab bhi khuli ho wo jaisi hai waise hi gini jaati hai.

**`best_lines(table, beam, longest, alpha)` likho.** Rakhi hui lines return karo, sabse achhi pehle, har ek words ki list aur score ka pair.

Sabse bada score sabse achha hai. Scores ko **9 decimals tak round karke** milaya jaata hai. Agar do barabar hon to lines ko word dar word milao: jahan pehli baar farq aaye, wahan chhota word behtar hai. Score bina is rounding ke return karo.
