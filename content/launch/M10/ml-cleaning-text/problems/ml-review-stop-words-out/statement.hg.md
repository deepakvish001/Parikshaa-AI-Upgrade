Review se stop words (jaise `hai`, `ka`, `aur`) hatao, keep list wale words ko chhodkar (taaki `accha nahi hai` mein `nahi` bache).

**`drop_stop_words(words, stop, keep)` likho.** Sab strings ki lists hain. Word tab hatta hai jab wo `stop` mein ho **aur** `keep` mein na ho. Compare karte waqt capital chhote ka farak nahi, lekin bacha word bilkul waise hi return hota hai jaisa likha tha.

Bache words purane order mein, aur bachne wala **hissa** return karo:

$$\text{share} = \frac{\text{words that stay}}{\text{words in the review}}$$

Do baar aaya word do baar gina jaata hai. Khaali review ka share `0.0`. Inputs ko mat badalna.
