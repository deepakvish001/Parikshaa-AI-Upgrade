Lab system ki events se un sab ko nikaalo jinhone ek patient ki koi report dekhi.

Ek councillor ka test result subah ke akhbaar mein tha, aur lab ke malik poochhte hain ki use kisne dekha. Report dekhne ke har tarike ka naam "open" nahi hai.

**`who_read(patient, since, until, reports, events)` likho.** Time `"2026-11-03 09:14"` jaise text hain, din `"2026-11-03"` jaise.

- `reports`: har ek mein `id`, `patient`, `centre`, aur `made`, ek time.
- `events`: kisi kram mein nahi. Har ek mein `at`, `staff`, `act`, aur `act` ke hisaab se aur bhi. Sirf `since ≤ at ≤ until` wali ginti hain.

Kis `act` mein kya dikhta hai:

- `open`, `print`: `report` wali ek ID.
- `search`: `shown` ki har ID, kyunki **screen ki list mein results bhi dikhte hain**.
- `export`: `centre` ki har wo report jo `first` din se `last` din tak bani, dono milakar, aur export ke time tak **ban chuki thi**; usi minute mein bani report bhi ginti hai.
- Koi aur `act`: koi report nahi.

`by` ho aur `None` na ho, to dekhne wala `staff` nahi, `by` wala hai: support us naam se kaam kar raha tha. `refused` `true` ho to event roki gayi aur kuch nahi dikha; roka gaya insaan bhi aise hi milta hai, pehle `by`, phir `staff`.

**Ek dict return karo:**

- `readers`: jisne `patient` ki koi report dekhi, har us insaan ka ek dict: `who`; `times`, aise events ki ginti; `first` aur `last`, sabse pehle aur sabse baad wale ka time; `reports`, is patient ki dekhi hui reports ki IDs, sorted, bina dohraaye. Readers ko `first`, phir `who` se sort karo.
- `refused`: jo kam se kam ek baar roke gaye jab wo `patient` ki report dekh lete, sorted, bina dohraaye. Ek naam dono mein ho sakta hai.
