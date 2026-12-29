`struct Date { int day; int month; int year; };` ke liye `++` ke dono forms likho: `Date& operator++(Date& d)` aur `Date operator++(Date& d, int)`.

- `++d` `d` ko agle din le jaata hai aur `d` hi lautata hai.
- `d++` `d` ko agle din le jaata hai aur **pehle wali** date lautata hai.
- Leap year mein February ke 29 din: jo year 400 se divide ho, ya 4 se ho aur 100 se nahi.

Program likha hua hai. Har date `d` ke liye wo `Date old = d++;` karta hai, `old` aur `d` print karta hai, phir `++(++d);` karke `d` dobara print karta hai.
