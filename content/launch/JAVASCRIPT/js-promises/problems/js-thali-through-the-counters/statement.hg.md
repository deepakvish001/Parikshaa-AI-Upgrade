Hostel mess mein ek thali counters ki line ke saamne se jaati hai. Shuru mein usmein `start` gram khana hai, aur har counter amount badalta hai.

**Function `passThali(start, counters)` likho.** `counters` functions ka array hai. Har ek abhi ke grams leta hai aur naye grams deta hai: kabhi seedha number, kabhi ek **promise** jo baad mein fulfil hota hai.

Counters ko array ke order mein ek ke baad ek call karo. Agla counter tabhi call ho jab usse pehle wala khatam ho chuka ho, aur use usi counter ka number mile. Aakhri counter ke baad ke grams ka promise return karo. Koi counter na ho to wo `start` ke saath fulfil hota hai.
