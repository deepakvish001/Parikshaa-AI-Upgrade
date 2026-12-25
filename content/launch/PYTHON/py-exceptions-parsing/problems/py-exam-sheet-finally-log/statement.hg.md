School ka clerk har answer sheet ke marks text ki tarah daalta hai. Head teacher ko har sheet ke liye program ke steps ka log chahiye.

**Function `grade(text, log)` likho.** Ye kaam karte hue list `log` mein words append karta hai, ek hi `try` statement se:

- `try` block ke shuru mein `try` append karo. Phir `text` ko `int` se convert karo.
- 0 se kam mark wahin `ValueError` raise karta hai. Theek 0 mark seedha `try` block se `absent` return karta hai.
- `except ValueError` mein (galat text ya negative mark) `except` append karke `redo` return karo.
- `else` mein `else` append karo. 100 se upar mark wahan `ValueError` raise karta hai. Warna 35 ya zyada par `pass`, nahi to `fail` return karo.
- `finally` mein `finally` append karo. Ye har sheet ke liye chalna chahiye.

Bahar ka program likha hua hai. Wo har sheet ke liye `grade` call karta hai. Agar function se `ValueError` bahar aaye, to wo log mein `caught` jodta hai aur result `rejected` leta hai.
