Devanagari naam ko dikhne wale letters mein baanto aur `w` cells wale board par fit karo.

Naam code points ki list hai; ek dikhne wale letter ko kai chahiye ho sakte hain. Left se right kaat-te hue pehla code point letter shuru karta hai. Baad wala **pichhle letter ke saath** rehta hai agar:

1. Wo mark ho (Unicode category `Mn` ya `Mc`): vowel signs, nukta, anusvara aur halant `094D` sab marks hain.
2. Wo `200C` ho, joiner jiska apna koi shape nahi.
3. Wo consonant ho (`0915` se `0939` ya `0958` se `095F`) aur **theek pehle** wala code point halant `094D` ho.

Baaki har code point naya letter shuru karta hai.

**`fit_on_board(name, w)` likho.** `name` string hai, `w` cells ki ginti. Poore naam ke dikhne wale letters ki ginti, aur paint karne wala text return karo: `w` letters tak ho to poora naam, warna pehle `w - 1` letters phir full stop `.`.

Python mein `unicodedata.category(ch)` category deta hai. Program code points ko string aur wapas banata hai.
