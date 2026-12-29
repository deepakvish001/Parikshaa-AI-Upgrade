**`night_report(read, answers)` likho**: ek raat ki sync ko ek imaandaar report mein batao.

Cold storages ki ek chain har raat apna stock mandi portal ko bhejti hai. Subah kisaan phone karte hain: "Mere aloo portal par nahi hain." Par program bas `done` bolta hai.

- `read`: aaj raat storage se padhe gaye lot numbers, har ek ek baar.
- `answers`: portal ne jo kaha, kram se. Har ek mein `lot` aur `did` hai: `"added"`, `"updated"`, `"same"` ya `"refused"`. Refused wale mein `why` ho sakta hai.

Rules:

- Portal ek lot ke liye do baar jawab de sakta hai. **Lot ka sirf aakhri answer gina jaata hai.**
- Jis answer ka lot `read` mein nahi hai, use chhod do.
- `read` ka jo lot bina answer ke hai, wo **unanswered** hai.

**Ek dict return karo** jisme ho:

- `read`, `added`, `updated`, `same`, `refused`, `unanswered`: kitne lots. Aakhri paanch ka jod hamesha `read` hota hai.
- `reasons`: refused lots ki har wajah ke liye ek list `[why, how many, lots]`. `lots` mein aise pehle 3 lots hain, `read` ke kram mein. Sabse zyada baar aayi wajah pehle; ginti barabar ho to wajah ke text se, Python ke normal string order mein. Jo `why` hai hi nahi, `null` hai ya `""` hai, wo `"no reason given"` gina jaata hai.
- `verdict`: inme se pehla jo sach ho:
  1. `"nothing read"`: `read` khaali hai;
  2. `"stopped"`: koi lot added, updated ya same nahi hai;
  3. `"look"`: koi lot refused ya unanswered hai;
  4. `"good"`: warna.
