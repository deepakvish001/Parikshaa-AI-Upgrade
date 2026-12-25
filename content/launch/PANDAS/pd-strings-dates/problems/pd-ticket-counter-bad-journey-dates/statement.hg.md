Ek railway ticket counter par har ticket ki journey date haath se type hoti hai. Sahi form hai `day/month/year`, jaise 7 March 2024 ke liye `7/3/2024` ya `07/03/2024`. Day aur month mein 1 ya 2 digits hote hain aur year mein 4.

Entry **galat** hai agar wo is form mein nahi hai, ya aisa koi din hota hi nahi (jaise `31/04/2024`).

**`check_dates(entries)` likho.** `entries` text ki pandas Series hai. Do cheezein return karo: galat entries ki ginti, aur saari sahi dates ki list `YYYY-MM-DD` text mein, **sabse pehli se sabse baad wali tak**. Do baar type hui date do baar hi rahegi.
