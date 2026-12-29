Generator se canteen ke orders ko trays me group karo. Har order plates ki ginti hai, aur `0` matlab ghanti baji.

**Generator `trays(orders, cap)` likho.** `orders` ek iterator hai jise **sirf ek baar** padha ja sakta hai, aur wo shayad kabhi khatam na ho. Har bheji gayi tray ke liye ek pair `(orders_on_tray, plates)` yield karo:

- Order jis kram me aate hain usi kram me khuli tray par jaate hain. Tray me zyada se zyada `cap` plates aati hain aur order kabhi toda nahi jaata.
- Tray me theek `cap` plates hote hi wo bhej di jaati hai, **agla order padhne se pehle**.
- Agar agla order fit na ho, to khuli tray bhej do aur wo order agli tray shuru karta hai.
- Ghanti khuli tray ko bhej deti hai. Khaali tray par wo kuch nahi karti.
- Orders khatam ho jaayein to jo tray khaali nahi hai wo bhej di jaati hai.

Iske aas paas ka program orders ke register ko `rounds` baar dohraata hai (`rounds = 0`: hamesha), zyada se zyada `m` trays leta hai, aur har tray ke baad print karta hai ki ab tak kitne orders padhe gaye.
