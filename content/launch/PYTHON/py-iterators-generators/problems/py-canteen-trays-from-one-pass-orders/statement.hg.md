Canteen ki window par ek ke baad ek order aate hain. Har order plates ki ginti hai, aur `0` matlab manager ne ghanti bajayi.

**Generator `trays(orders, cap)` likho.** `orders` ek iterator hai jise **sirf ek baar** padha ja sakta hai, aur wo shayad kabhi khatam na ho. Har bheji gayi tray ke liye ek pair `(orders_on_tray, plates)` yield karo:

- Order jis kram mein aate hain usi kram mein khuli tray par jaate hain. Tray mein zyaada se zyaada `cap` plates aati hain aur order kabhi toda nahi jaata.
- Tray mein theek `cap` plates hote hi wo bhej di jaati hai, **agla order padhne se pehle**.
- Agar agla order fit na ho, to khuli tray bhej do aur wo order agli tray shuru karta hai.
- Ghanti khuli tray ko bhej deti hai. Khaali tray par wo kuch nahi karti.
- Orders khatam ho jaayein to jo tray khaali nahi hai wo bhej di jaati hai.

Iske aas paas ka program likha hua hai. Wo orders ke register ko `rounds` baar dohraata hai (`rounds = 0`: hamesha), zyaada se zyaada `m` trays leta hai, aur har tray ke baad print karta hai ki ab tak kitne orders padhe gaye.
