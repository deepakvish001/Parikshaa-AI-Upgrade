Ek councillor ka test result subah ke akhbaar mein tha. Lab ke malik tumse poochhte hain: "Hamari lab mein ise kisne dekha?" Tumhare paas lab system ki events ki list hai. Report dekhne ke har tarike ka naam "open" nahi hai.

**`who_read(patient, since, until, reports, events)` likho.** Time `"2026-11-03 09:14"` jaise text hain, din `"2026-11-03"` jaise.

`reports` mein har report ke liye ek dict hai: `id`, `patient`, `centre`, aur `made`, yaani wo kab bani.

`events` kisi kram mein nahi hain. Unhe dekho jinka `since ≤ at ≤ until` ho. Har ek mein `at`, `staff`, `act` hai, aur `act` ke hisaab se aur bhi:

- `open` aur `print` mein `report` hai, ek ID.
- `search` mein `shown` hai, yaani screen ki list ki IDs. **List mein results bhi dikhte hain, isliye uski har report dekhi gayi.**
- `export` mein `centre`, `first` aur `last` hain, do din. File mein us centre ki har wo report hai jo `first` din se `last` din tak bani, dono milakar, aur jo export ke time tak **ban chuki thi**.
- Kisi aur `act` mein koi report nahi dikhti.

Agar event mein `by` hai aur wo `None` nahi hai, to support ka koi insaan `staff` ke naam se kaam kar raha tha: dekhne wala wahi hai jo `by` mein hai.

Jis event mein `refused` `true` hai use system ne rok diya tha, aur kuch nahi dikha.

Ek dict return karo:

- `readers`: har us insaan ke liye ek dict jisne `patient` ki koi report dekhi: `who`; `times`, aise events ki ginti; `first` aur `last`, sabse pehle aur sabse baad wale ka time; `reports`, is patient ki jo reports usne dekhi unki IDs, sorted, bina dohraaye. Readers ko `first` se sort karo, phir `who` se.
- `refused`: un logon ke naam jo kam se kam ek baar roke gaye jab wo `patient` ki report dekh lete, sorted, bina dohraaye. Ek naam dono hisson mein ho sakta hai.
