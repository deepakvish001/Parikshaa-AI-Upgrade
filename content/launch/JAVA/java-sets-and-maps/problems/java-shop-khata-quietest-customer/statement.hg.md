Ek dukaandaar khata (udhaar ki kitaab) rakhta hai jismein har customer ka ek balance hai. Wo un customers ko yaad dilana chahta hai jo sabse lambe samay se **shaant** hain. Udhaar lene ya balance poochne se customer *touch* hota hai. Dukaandaar ka khud ye check karna ki naam kitaab mein hai ya nahi, use touch **nahi** karta.

**Class `Khata` likho.**
- `void add(String name, int amount)` balance mein `amount` jodta hai (naya naam 0 se shuru). Naam touch hota hai.
- `long ask(String name)` balance deta hai aur naam ko touch karta hai. Anjaan naam par `-1` deta hai aur kuch nahi jodta.
- `boolean has(String name)` batata hai ki naam kitaab mein hai ya nahi. Kuch touch nahi karta.
- `List<String> quiet(int k)` sabse lambe samay se untouched `k` naam deta hai, sabse shaant pehle, `name:balance` ke roop mein (kam hon to sab). Kuch touch nahi karta.
- `String close()` sabse shaant naam ko hata kar `name:balance` deta hai, ya kitaab khaali ho to `-`.

Commands padhne wala program likha hua hai.
