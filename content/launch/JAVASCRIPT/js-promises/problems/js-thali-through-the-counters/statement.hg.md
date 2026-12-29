**Function `passThali(start, counters)` likho.** `start` thali par khane ke grams hain. `counters` functions ka array hai. Har ek abhi ke grams leta hai aur naye grams deta hai: kabhi seedha number, kabhi ek **promise** jo baad mein fulfil hota hai.

Counters ko array ke order mein ek ke baad ek call karo. Agla counter tabhi call ho jab usse pehle wala khatam ho chuka ho, aur use usi counter ka number mile. Aakhri counter ke baad ke grams ka promise return karo. Koi counter na ho to wo `start` ke saath fulfil hota hai.
