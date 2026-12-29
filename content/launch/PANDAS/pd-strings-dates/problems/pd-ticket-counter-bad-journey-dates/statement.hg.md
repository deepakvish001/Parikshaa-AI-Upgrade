Haath se type ki journey dates check karo: galat entries gino aur sahi dates sort karo.

Sahi form `day/month/year` hai, jaise 7 March 2024 ke liye `7/3/2024` ya `07/03/2024`. Day aur month me 1 ya 2 digits hote hain aur year me 4.

Entry **galat** hai agar wo is form me nahi hai, ya aisa koi din hota hi nahi (jaise `31/04/2024`).

**`check_dates(entries)` likho.** `entries` text ki pandas Series hai. **Do cheezein return karo:** galat entries ki ginti, aur saari sahi dates ki list `YYYY-MM-DD` text me, **sabse pehli se sabse baad wali tak**. Do baar type hui date do baar hi rahegi.
