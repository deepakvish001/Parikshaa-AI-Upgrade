Ek post office ke paas `parcels` table hai, columns `pid` (parcel number), `beat` (jis area mein jaana hai uska number) aur `grams` (wazan).

Postman ko chhote `beat` wale parcels pehle chahiye. Ek hi beat ke andar **bhaari** parcel pehle. Kisi do parcels ka beat aur wazan dono ek jaise nahi hote.

**Function `loading_order(parcels)` likho.** Table ko isi order wali rows ke saath return karo.

Program kai test cases padhta hai, har ek ke liye tumhara function ek baar call karta hai aur parcel numbers print karta hai.
