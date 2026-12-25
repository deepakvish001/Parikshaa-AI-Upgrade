Ek poultry farm mein `k` egg belts hain. Har belt ek iterable hai jo ande ka weight deti hai; kuch belts kabhi khatam nahi hoti, aur kuch jam ho sakti hain. Ek packer baari baari har belt se ek anda leta hai.

**Generator function `roundRobin(belts)` likho.**

- Shuru hote hi wo har belt ko, diye gaye order mein, kholta hai (`belt[Symbol.iterator]()`).
- Phir wo belts par order mein baar baar ghoomta hai aur har ek se ek anda yield karta hai. Jo belt done kahe wo hata di jaati hai. Koi belt na bache to wo khatam.
- Kisi belt ka `next()` tabhi call ho jab usse abhi anda chahiye, pehle se kabhi nahi.
- **Wo kaise bhi ruke** (padhne wala jaldi ruke, ya kisi belt ka `next()` throw kare), har abhi tak khuli belt ko uske `return()` se band kiya jaata hai, belts ke order mein. Jo belt done keh chuki ya throw kar chuki, use band nahi karte. Error padhne wale tak jaata hai.
