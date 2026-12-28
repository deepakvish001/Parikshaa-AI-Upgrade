Kisi ko pehle se pata nahi hota ki model ka answer kitna lamba hoga. Isliye server requests ko andar leta hai jab tak **abhi** jagah hai, aur memory khatam hone par kisi ko thodi der ke liye bahar kar deta hai. Tum isi server ko simulate karoge; sab kuch CPU par chalta hai.

Request i step `arrive[i]` ke ant mein aati hai, `prompt[i]` tokens laati hai aur use `need[i]` tokens likhne hain. Arrivals kabhi ghatte nahi, aur chhote index wali request pehle wali maani jaati hai. Memory mein `limit` tokens aate hain. Jo request **andar** hai, wo `prompt[i]` aur ab tak likhe tokens ki jagah leti hai. Har step 1, 2, 3, … se pehle do kaam hote hain, isi order mein:

1. **Bahar.** Is step mein andar ka har koi ek token likhega aur uske liye ek jagah aur chahiye. Jab tak li hui jagah plus andar ki har request ke liye ek, `limit` se **zyada** hai, andar ki **sabse bade index** wali request bahar jaati hai: uski saari jagah khaali hoti hai aur wo queue mein **sabse aage** lagti hai. Uske likhe tokens text ke roop mein nahi khote; sirf memory ke notes jaate hain.
2. **Andar.** Jab tak queue ki sabse aage wali request aa chuki hai (`arrive` is step ke number se chhota hai) aur fit hoti hai, wo andar aati hai. Wo fit hai agar li hui jagah, plus uska apna prompt aur likhe tokens, plus andar ki har request ke liye ek (use mila kar) `limit` se zyada na ho. Jo pehli aayi nahi hai ya fit nahi hoti, wahin ye rukta hai.

Phir step chalta hai: andar ka har koi ek token likhta hai. Jisne apne saare `need[i]` tokens likh liye, wo isi step mein khatam hai, aur uski jagah agle step se khaali hai. Jo wapas andar aata hai, use apna prompt **aur** saare likhe tokens dobara padhne padte hain; usi step mein wo ek token likhta bhi hai.

**`serve(arrive, prompt, need, limit)` likho.** Use teen 1-D whole-number arrays aur ek number milta hai. `(finish, thrown, again)` return karo: ek array jisme har request ke khatam hone ka step hai, kitni baar koi bahar kiya gaya, aur kitne tokens dobara padhe gaye (prompt plus likhe tokens, har wapsi ka jod). Har request akeli ho to fit hoti hai: `prompt[i] + need[i] ≤ limit`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
