Ek answer sheet ko ek `try` statement se grade karo aur log karo ki uske kaunse hisse chale.

**Function `grade(text, log)` likho.** Ye kaam karte hue list `log` me words append karta hai:

- `try` block ke shuru me `try` append karo. Phir `text` ko `int` se convert karo.
- 0 se kam mark wahin `ValueError` raise karta hai. Theek 0 mark seedha `try` block se `absent` return karta hai.
- `except ValueError` me (galat text ya negative mark) `except` append karke `redo` return karo.
- `else` me `else` append karo. 100 se upar mark wahan `ValueError` raise karta hai. Warna 35 ya zyada par `pass`, nahi to `fail` return karo.
- `finally` me `finally` append karo. Ye har sheet ke liye chalna chahiye.

Bahar ka program har sheet ke liye `grade` call karta hai. Agar function se `ValueError` bahar aaye, to wo log me `caught` jodta hai aur result `rejected` leta hai.
