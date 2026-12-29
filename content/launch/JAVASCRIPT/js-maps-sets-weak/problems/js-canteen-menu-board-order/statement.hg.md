Canteen menu board ke liye **function `makeBoard()` likho**. Har dish ka code hota hai, jaise `idli` ya `12`. Wo in methods wala object return karta hai:
- `put(code, price)`: nayi dish **sabse neeche** likhi jaati hai; board par pehle se likhi dish ka sirf price badalta hai aur wo **apni line mein rehti hai**;
- `remove(code)`: dish mita deta hai; thi to `true`, warna `false`. Baad mein dobara put ho to wo nayi hai aur neeche jaati hai;
- `top()`: sabse upar wali dish ka code, khaali board par `"-"`;
- `lines()`: `"code:price"` texts ka array, upar se neeche.

Tumhare function ke aas paas ka program operations padhta hai aur tumhara return print karta hai.
