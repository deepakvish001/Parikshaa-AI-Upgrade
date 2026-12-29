Aisa model server simulate karo jo **abhi** jagah hone par requests andar leta hai, aur memory khatam hone par sabse nayi ko bahar (preempt) karta hai.

Request i step `arrive[i]` ke ant me aati hai, `prompt[i]` tokens laati hai aur `need[i]` tokens likhne hain. Arrivals kabhi girte nahi, aur chhote index wali requests pehle maani jaati hain. Memory me `limit` tokens aate hain. **Andar** wali request `prompt[i]` plus ab tak likhe tokens rakhti hai. Har step 1, 2, 3, … se pehle do cheezein is order me hoti hain:

1. **Out.** Is step me andar ka har koi ek token likhega aur use ek aur jagah chahiye. Jab tak rakhi jagahen plus har andar wali request ke liye ek `limit` se **zyada** hon, **sabse bade index** wali andar ki request bahar phenki jaati hai: uski saari jagahen khaali aur wo queue ke **aage** jaati hai. Uske likhe tokens text ke roop me khote nahi; sirf memory ke notes.
2. **In.** Jab tak queue ke aage wali request aa chuki (`arrive` is step ke number se chhota) aur fit ho, wo andar aati hai. Fit tab jab rakhi jagahen, plus uske prompt aur likhe tokens, plus har andar wali request (khud samet) ke liye ek, zyada se zyada `limit` hon. Pehli na aayi ya na fit hone wali par ye ruk jaata hai.

Phir step chalta hai: andar ka har koi ek token likhta hai. Saare `need[i]` tokens likh chuki request is step me khatam hai, aur uski jagahen agle step se khaali. Wapas aane wale ko apna prompt **aur** saare likhe tokens dobara padhne padte hain; wo usi step me token bhi likhta hai.

**`serve(arrive, prompt, need, limit)` likho.** Ise teen 1-D whole-number arrays aur ek number milta hai. `(finish, thrown, again)` return karo: har request ke khatam hone ke step ka array, kitni baar kisi ko bahar kiya, aur kitne tokens dobara padhe (saari wapsiyon par prompt plus likhe tokens ka jod). Akeli har request fit hoti hai: `prompt[i] + need[i] ≤ limit`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
