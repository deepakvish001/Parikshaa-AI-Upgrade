Post office ke sorting room mein do tables hain, `1` aur `2`. Har table par chitthiyon ka ek dher hai. Nayi chitthi **sabse upar** rakhi jaati hai, aur sirf upar wali chitthi uthayi ja sakti hai.

**Ek dher ke liye class `MailPile` likho**, in methods ke saath:

- `void push(String name)` chitthi ko upar rakhta hai.
- `String pop()` upar wali chitthi hata kar uska naam return karta hai, ya dher khaali ho to `"-"`.
- `String top()` upar wali chitthi ka naam bina hataye return karta hai, ya `"-"`.
- `String moveTo(MailPile other)` is dher ki upar wali chitthi uthata hai, `other` ke upar rakhta hai aur uska naam return karta hai. Agar ye dher khaali ho to `"-"` return karta hai aur kuch nahi badalta.
- `String listing()` saare naam **upar se neeche** ek ek space ke saath return karta hai, ya `"-"`.
- `int size()` chitthiyon ki ginti return karta hai.

Class ke aas paas ka program likha hua hai. Wo do dher banata hai aur tumhare methods call karta hai.
