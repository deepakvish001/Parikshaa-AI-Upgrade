Cold storage ke taraazu par Imran kisaan ke aate hi form kholta hai, bags tolta hai, aur taiyaar hone par Save dabaata hai, kabhi aadhe ghante baad. Storage ke log mein wo minute rehta hai jab form **khula** tha. Isliye koi entry baad ke time wali entries ke bhi kaafi baad log mein aa sakti hai. Sync sirf apne mark ke baad ki entries maangti thi aur use kabhi dekh nahi paayi. Phir mandi portal 80 bags dikhata raha jahan 30 bache the.

Ek run ke liye **`send_with_overlap(log, portal, mark, overlap)` likho.** Mark se thoda pehle se dobara padho, aur jo dohraya hai use hatao. Naya mark return karo. Times storage ke khaate khulne se ab tak ke poore minutes hain.

- `log.since(minute)` ab tak save hui wo entries lautata hai jinka `opened_at` ye minute ya iske baad ka hai, usi kram mein jisme wo save hui. Har ek mein `lot`, `rev`, `opened_at` aur `bags` hai. Ise ek baar call karo, `mark - overlap` ke saath. Koi form `overlap` minutes se zyada khula nahi rehta.
- `rev` ek lot ke saves ginta hai: 1, 2, 3, … **Sabse bada `rev` hi lot ka sach hai.** Do clerks ek hi lot ka form ek saath khol sakte hain, isliye bade `rev` ka `opened_at` pehle ka ho sakta hai.
- Log do computers se jodkar banta hai, aur wahi entry usme do baar ho sakti hai.
- `portal.revs(lots)` lot numbers ki list leta hai aur dict lautata hai: har lot ke liye portal ke paas kaunsa `rev` hai. Jis lot ko wo nahi jaanta wo usme nahi hota. Ye slow hai, isliye ise zyada se zyada ek baar call karo.
- `portal.put(entry)` us lot ki purani jaankari ki jagah ye entry store karta hai.

Window ke har lot ke liye sirf uski sabse bade `rev` wali entry put karo, ek baar, aur tabhi jab portal lot ko nahi jaanta ya uske paas chhota `rev` hai.

Naya mark tumhari padhi hui entries ka sabse baad wala `opened_at` hai, par wo kabhi peeche nahi jaata: agar wo `mark` se pehle ka hai, ya kuch aaya hi nahi, to `mark` return karo.
