Kota ke ek hostel ne apne purane registers teen number columns mein type kiye hain: joining ka day, month aur year. Kuch clerks ne month pehle likha, kuch ne year ke sirf do digits likhe, aur kuch dates kabhi thi hi nahi. Har row ko ek number banana hai: 1 January 1900 se beete hue din.

Har row ke liye ye karo:

1. **Year.** `year` agar 0 se 99 tak hai, to wo do digit wala hai: `pivot` ke **barabar ya kam** ho to 2000 jodo, nahi to 1900 jodo. Baaki koi bhi year waisa hi rehta hai. Final year 1900 se 2099 tak hona chahiye.
2. **Jaisa type hua.** Day aur month us year mein asli date banate hain, to wahi lo.
3. **Ulta karke.** Nahi, par day aur month ki jagah badalne par date asli hai, to wo lo. Tab row **swapped** hai.
4. Dono mein se koi asli na ho, to row **hopeless** hai.

Date asli tab hai jab month 1 se 12 tak ho aur day 1 se us month ki lambai tak. February mein leap year mein 29 din hote hain, warna 28. Year tab leap hai jab wo 4 se divide ho, par jo year 100 se divide hota hai use 400 se bhi divide hona padega: 2000 leap hai, 1900 nahi.

Row ka jawab hai

$$\text{days} = \text{number of days from 1 January 1900 to the date}$$

yaani us date tak beete din. 1 January 1900 ka jawab 0 hai aur 2 January 1900 ka 1. Hopeless row ko -1 milta hai.

**`fix_dates(day, month, year, pivot)` likho.** Pehle teen barabar lambai ke 1-D integer arrays hain. Utni hi lambai ke do arrays return karo: `days` (integers) aur `swapped` (`True` ya `False`). Inputs ko mat badalna.

Tables lambi hain. Program case ki rows ko `copies` baar ek ke neeche ek likhta hai aur lambe arrays par aapka function **ek hi baar** bulata hai, das lakh rows tak; rows par loop bahut dheema hai.
