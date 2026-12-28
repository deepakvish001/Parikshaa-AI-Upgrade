Ek painter gaon ke naam Devanagari mein board par likhta hai. Uske board ke ek cell mein ek **dikhne wala letter** aata hai. Computer naam ko code points ki list mein rakhta hai, aur ek dikhne wale letter ko kai code points lag sakte hain: ek consonant, ek vowel sign, upar ek bindu.

Ye rules naam ko baayein se daayein dikhne wale letters mein baantte hain. Pehla code point hamesha naya letter shuru karta hai. Baad ka code point **apne se pehle wale letter ke saath rehta hai** jab inmein se koi baat sach ho:

1. Wo mark hai: uski Unicode category `Mn` ya `Mc` hai. Vowel signs, nukta, anusvara aur halant `094D` sab marks hain.
2. Wo `200C` hai, ek joiner sign jiska apna koi shape nahi.
3. Wo consonant hai (`0915` se `0939` ya `0958` se `095F`) aur **theek usse pehle** wala code point halant `094D` hai.

Baaki har code point naya letter shuru karta hai.

**`fit_on_board(name, w)` likho.** `name` ek string hai aur `w` cells ki ginti. Do cheezein return karo: poore naam mein dikhne wale letters ki ginti, aur paint karne wala text. Agar naam mein zyada se zyada `w` letters hain to poora naam paint karo. Nahi to pehle `w - 1` letters, aur aakhri cell mein full stop `.`.

Python mein `unicodedata.category(ch)` character ki category deta hai. Function ke aas paas ka program code points ko string banata hai aur wapas bhi.
