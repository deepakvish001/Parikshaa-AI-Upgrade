February hai, aur Indore ke ek school me board ke practical exams agle hafte shuru hain. Class 12 ke har student ke paas practical files ka dher hai: chemistry file, physics file, biology record, computer project. Har file alag teacher ke paas jaati hai, aur har teacher ne ek ghanta tay kiya hai jab tak file uski table par honi chahiye.

Ek student ke paas `n` files hain. File `i` ko `p[i]` ghante kaam chahiye, aur wo **ghante `d[i]` tak due** hai, ghante abhi se gine jaate hain (ghanta 0). Student **ek waqt me ek file** par kaam karta hai, ghante 0 se, bina break, aur kisi file ko beech me nahi chhodta. To agar usse pehle ki files ne kul `T` ghante liye, to file `i` ghante `T + p[i]` par khatam hoti hai.

Saari files khatam karni hain, late wali bhi. Ek file ki **lateness** ye hai ki wo apne due ghante ke kitne ghante baad khatam hui: `max(0, finish - d[i])`. Jo file theek ghante `d[i]` par khatam ho wo time par hai, lateness 0.

Teachers dayalu hain, par principal nahi: student ke practical marks files me **sabse badi lateness** ke hisaab se katte hain. Student files kisi bhi kram me kar sakta hai.

**Har student ke liye sabse badi lateness ki sabse chhoti sambhav value print karo.**

`t` students (test cases) hain. Function `leastLateness(hours, due)` likho (Python aur C me: `least_lateness`) jo ek student ke liye ye number lautaye. Ek student ke paas `10^5` tak files ho sakti hain, isliye har kram aazmana bahut dheema hai.
