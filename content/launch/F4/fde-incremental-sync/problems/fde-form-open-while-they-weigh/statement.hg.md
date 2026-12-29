Ek sync run ke liye **`send_with_overlap(log, portal, mark, overlap)` likho**: log ko mark se thoda pehle se dobara padho, jo naya hai wo bhejo, aur naya mark return karo.

Cold storage apne lots mandi portal ko bhejta hai. Log mein wo minute rehta hai jab form **khula**, par entry baad mein save hoti hai, kabhi aadhe ghante baad. Purani sync sirf mark ke baad ki entries maangti thi aur inhe chhod deti thi: portal 80 bags dikhata raha jahan 30 bache the.

Times poore minutes hain.

- `log.since(minute)` ab tak save hui wo entries lautata hai jinka `opened_at` ye minute ya iske baad ka hai, save hone ke kram mein. Har ek mein `lot`, `rev`, `opened_at` aur `bags` hai. Ise ek baar call karo, `mark - overlap` ke saath. Koi form `overlap` minutes se zyada khula nahi rehta.
- `rev` ek lot ke saves ginta hai: 1, 2, 3, … **Sabse bada `rev` hi lot ka sach hai.** Bade `rev` ka `opened_at` pehle ka ho sakta hai.
- Wahi entry log mein do baar ho sakti hai.
- `portal.revs(lots)` lot numbers ki list leta hai aur dict lautata hai: har lot ke liye portal ke paas kaunsa `rev` hai. Jis lot ko wo nahi jaanta wo usme nahi hota. Ise zyada se zyada ek baar call karo.
- `portal.put(entry)` us lot ki purani jaankari ki jagah ye entry store karta hai.

Padhe hue har lot ke liye sirf sabse bade `rev` wali entry put karo, ek baar, aur tabhi jab portal lot ko nahi jaanta ya uske paas chhota `rev` hai.

**Naya mark return karo**: tumhari padhi hui entries ka sabse baad wala `opened_at`. Wo kabhi peeche nahi jaata: agar wo `mark` se pehle ka hai, ya kuch aaya hi nahi, to `mark` return karo.
