Notice ke words ko theek `width` characters ki lines me jamao, har khaali jagah par dot `.` ke saath.

**Bharna.** Current line par words order me rakhte jao jab tak wo paas-paas ke words ke beech kam se kam ek dot ke saath fit hon. Jo fit nahi hota wo agli line shuru karta hai.

**Spacing.** Lines ke number upar se 1, 2, 3, ... hain.
- **Aakhri** line me words ke beech theek ek dot, aur `width` poori hone tak dots ant me.
- **Do ya zyada words** wali har doosri line word se shuru aur word par khatam hoti hai. Dots gaps me jitna ho sake barabar baanto. Kuch bach jaayein, to odd line par **sabse baayein** gaps ko, aur even line par **sabse daayein** gaps ko ek-ek extra dot do.
- **Ek word** wali har doosri line me word beech me. Dots barabar na bantein to daayein taraf ek zyada.

**Taiyaar lines print karo.** Function `formatNotice(words, width)` likho (Python aur C me: `format_notice`) jo lines order me lautaye (C me unhe print kare).
