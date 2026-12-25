Ek college printer notice ko theek `width` characters ki lines me chhaapta hai. Har khaali jagah ko wo dot `.` se dikhata hai. Tumhe notice ke words order me milte hain.

**Bharna.** Current line par words order me rakhte jao jab tak wo do paas-paas ke words ke beech kam se kam ek dot ke saath fit hon. Jo word fit nahi hota wo agli line shuru karta hai.

**Spacing.** Lines ke number upar se 1, 2, 3, ... hain.
- **Aakhri** line me words ke beech theek ek dot hota hai, aur `width` poori hone tak dots ant me lagte hain.
- **Do ya zyada words** wali har doosri line word se shuru hoti hai aur word par khatam hoti hai. Dots ko gaps me jitna ho sake barabar baanto. Kuch dots bach jaayein, to odd number wali line par **sabse baayein** gaps ko, aur even number wali line par **sabse daayein** gaps ko ek-ek extra dot do.
- **Ek word** wali har doosri line me word beech me hota hai. Dots barabar na bant sakein, to daayein taraf ek zyada jaata hai.

**Taiyaar lines print karo.** Function `formatNotice(words, width)` likho (Python aur C me: `format_notice`) jo lines order me lautaye (C me unhe print kare).
