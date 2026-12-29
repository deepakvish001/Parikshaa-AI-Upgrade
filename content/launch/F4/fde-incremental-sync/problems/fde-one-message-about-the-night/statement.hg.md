Cold storages ki ek chain har raat apna stock mandi portal ko bhejti hai, taaki vyapari dekh sakein ki kaunse lots bikne ke liye hain. Chain chalane wali Farida ko subah phone aate hain: "Mere aloo portal par nahi hain." Program bas `done` bolta hai. Unhe ek imaandaar message chahiye.

**`night_report(read, answers)` likho.** `read` un lot numbers ki list hai jo aaj raat storage se padhe gaye, har ek ek baar. `answers` wo hai jo portal ne kaha, kram se. Har answer mein `lot` aur `did` hai: `"added"`, `"updated"`, `"same"` ya `"refused"`. Refused wale mein `why` ho sakta hai.

- Jab koi call dobara hui, to portal ne ek lot ke liye do baar jawab diya. **Lot ka sirf aakhri answer gina jaata hai.**
- Jis lot ka answer `read` mein nahi hai, wo kisi aur raat ka hai. Use chhod do.
- `read` ka jo lot bina kisi answer ke hai, wo **unanswered** hai.

Ek dict return karo jisme ho:

- `read`, `added`, `updated`, `same`, `refused`, `unanswered`: kitne lots. Aakhri paanch ka jod hamesha `read` hota hai.
- `reasons`: refused lots ki har wajah ke liye ek list `[why, how many, lots]`. `lots` mein aise pehle 3 lots hain, `read` ke kram mein. Sabse zyada baar aayi wajah pehle; ginti barabar ho to wajah ke text se, Python ke normal string order mein. Jo `why` hai hi nahi, `null` hai ya `""` hai, wo `"no reason given"` gina jaata hai.
- `verdict`: inme se pehla jo sach ho: `"nothing read"` jab `read` khaali ho; `"stopped"` jab koi lot added, updated ya same na ho; `"look"` jab koi lot refused ya unanswered ho; `"good"`.
