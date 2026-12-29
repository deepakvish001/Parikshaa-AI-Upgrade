Ek staffing agency ka client kai shehron mein warehouses chalata hai. Unka system kabhi nahi kehta ki "ye worker chala gaya". Wo sirf har raat, **ek baar mein ek site ke liye**, un sab codes ki poori list deta hai jo wahan kaam karte hain. Hamari pehli raat ke baad Bhiwandi ki list ne Hosur ke saare workers "hata" diye, saath mein chhe helpers jinhe hamare office ne khud type kiya tha, aur ek aadmi jo do baj kar das minute par juda tha, jab list raaste mein thi.

**`compare(table, listing)` likho.** `listing` mein `site`, `made_at` (unke system ne list kis minute par likhi) aur `codes` hain. `table` ki row mein hai:

- `site` aur `code`. Har site apne workers ko khud number deti hai, isliye do sites par ek hi code do alag log hain;
- `by_hand`: `true` jab worker ko hamare office ne type kiya. Client ka system in logon ko nahi jaanta, aur inke codes uski lists mein kabhi nahi hote;
- `saved_at`: humne ye row aakhri baar kis minute par likhi;
- `gone`: `true` jab worker par "chala gaya" ka nishaan hai.

Codes ki teen lists ka dict return karo, har code ek hi baar, kram koi bhi:

- `new`: list ke wo codes jinki is site par koi row nahi;
- `back`: list ke wo codes jinki is site wali row par `gone` ka nishaan hai;
- `gone`: is site ki un rows ke codes jin par nishaan abhi nahi hai aur jo list mein nahi hain.

Haath se type ki hui row kisi list mein nahi jaati. Aur wo row bhi nahi jo `made_at` ke **baad** save hui: use list se zyada pata hai. Theek `made_at` par save hui row ko baaki jaisa hi dekho. `table` ko mat badlo.
