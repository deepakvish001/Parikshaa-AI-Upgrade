School office deewar ka calendar ek din karke palatta hai. Date hai `struct Date { int day; int month; int year; };`. Leap year mein February ke 29 din hote hain: wo saal jo 400 se divide ho, ya 4 se ho aur 100 se nahi.

**`Date` ke liye `++` ke dono roop likho**, `Date& operator++(Date& d)` aur `Date operator++(Date& d, int)`. `++d` `d` ko agle din par le jaata hai aur `d` khud wapas deta hai. `d++` `d` ko agle din par le jaata hai aur wo date wapas deta hai jo **pehle** thi.

Unke aas paas ka program likha hua hai. Har date `d` ke liye wo `Date old = d++;` karta hai, `old` aur `d` print karta hai, phir `++(++d);` karke `d` dobara print karta hai.
