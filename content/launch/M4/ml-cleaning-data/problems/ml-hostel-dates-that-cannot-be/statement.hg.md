Day, month aur year ki har row ko ek number mein badlo: 1 January 1900 se beete din.

Har row ke liye ye karo:

1. **Year.** Agar `year` 0 se 99 tak hai to do digit ka hai: `pivot` **tak** (barabar bhi) ho to 2000 jodo, warna 1900. Baaki years waise hi rehte hain. Aakhri year 1900 se 2099 tak hona chahiye.
2. **Jaisa type hua.** Agar day aur month us year mein asli date banate hain, to wahi lo.
3. **Ulta.** Nahi, par day aur month ki jagah badalne par date asli hai, to wo lo. Tab row **swapped** hai.
4. Dono asli nahi to row **hopeless** hai.

Date asli hai jab month 1 se 12 tak ho aur day 1 se us month ki lambai tak. February leap year mein 29 din ka, warna 28 ka. Leap year wo jo 4 se bhaag ho, par 100 se bhaag hone wala year 400 se bhi bhaag hona chahiye: 2000 leap hai, 1900 nahi.

Row ka jawab hai

$$\text{days} = \text{number of days from 1 January 1900 to the date}$$

yaani 1 January 1900 ka 0 aur 2 January 1900 ka 1. Hopeless row ko -1 milta hai.

**`fix_dates(day, month, year, pivot)` likho.** Pehle teen barabar lambai ke 1-D integer arrays hain. Usi lambai ke **do arrays return karo**: `days` (integers) aur `swapped` (`True` ya `False`). Inputs mat badalna.

Tables lambi hain. Program case ki rows `copies` baar ek ke neeche ek likhta hai aur tumhara function lambe arrays par **ek hi baar** call karta hai, das lakh rows tak; rows par loop bahut slow hai.
