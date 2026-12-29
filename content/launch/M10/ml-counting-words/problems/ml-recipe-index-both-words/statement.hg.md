"Ye words chahiye, wo nahi" jaise sawaal inverted index se jawab do, aur kaam gino.

Index har word ke liye use rakhne wali recipes ki badhti list rakhta hai, **har recipe ek baar**.

Sawaal mein **zaroori** words aur zyada se zyada ek **banned** word hai:

1. Alag zaroori words lo. List ki length se order karo, chhoti pehle (tie: chhota word number).
2. Pehle word ki list se shuru karo. Har agle word ke liye har bachi recipe us list mein dhoondho aur sirf maujood wali rakho. **Har dhoondhi recipe ek look hai.**
3. End mein banned word wali recipes hata do (koi look nahi).

**`search_recipes(recipes, n_words, questions)` likho.** `recipes[d]` word numbers (0 se `n_words - 1`) ka 1-D array hai, khaali ho sakta hai. `questions` `(need, ban)` ki list: kam se kam ek word number wala 1-D array, aur word number ya no ban ke liye `-1`. Har sawaal ka ek `(found, looks)` return karo: recipe numbers badhte hue, aur looks ki ginti.
