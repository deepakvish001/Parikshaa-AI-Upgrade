**`Scheduler` class likho**, jo jobs ko unka waqt aane par chalati hai. Wo asli time kabhi nahi dekhti: use ek clock di jaati hai, usi se poochti hai.

- `Scheduler(clock)`: `clock.now()` poore seconds mein time deta hai. Clock ko sirf program aage badhata hai.
- `after(delay, job)` `job` ko, jo bina argument ka function hai, `now + delay` ke liye plan karta hai aur uska ticket deta hai. Tickets `1, 2, 3, …` hain, `after` aur `every` dono ke saajhe.
- `every(period, job)` baar baar aane wali job plan karta hai: pehli baar `now + period` par, phir hamesha us waqt se `period` baad jab wo **due thi**, na ki jab chali. Uska ek hi ticket rehta hai.
- `cancel(ticket)` `True` deta hai agar wo job abhi planned hai, aur phir wo kabhi shuru nahi hoti. Warna `False`: anjaan ticket, pehle hi cancel, ya ek baar wali job jo **shuru ho chuki** hai. `every` wali job cancel hone tak hamesha planned hai, chalte waqt bhi.
- `next_due()` sabse pehle aane wali planned job ka due time deta hai, kuch planned na ho to `None`.
- `run_due()` un planned jobs ko ek ke baad ek chalata hai jinka due time `clock.now()` ke baad ka nahi hai: pehle sabse purana due time, barabar ho to chhota ticket. Wo batata hai kitni jobs shuru ki.
  - Job jo badalti hai wo turant lagu hai: delay `0` se plan ki gayi job usi `run_due()` mein chalti hai, cancel ki gayi nahi.
  - Clock door tak kood jaaye to `every` wali job har due time ke liye ek baar chalti hai.
  - Exception dene wali job bhi chali hui ginti hai, aur baaki chalti rehti hain.

**Jab koi job chal rahi ho, doosre threads har method call kar sakte hain, `run_due()` bhi, aur unhe jawab job khatam hone se pehle milna chahiye.** Kisi job ka koi planned waqt do baar nahi chalna chahiye. Kisi call ko job ka wait karna pade to program `STUCK` print karta hai.
