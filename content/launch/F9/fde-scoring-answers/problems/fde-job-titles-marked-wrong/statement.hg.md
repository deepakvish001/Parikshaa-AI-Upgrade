AI reader ne resumes se jo job titles nikaale unhe jaancho, dono taraf ko ek hi tareeke se saaf karke.

Meera hospitals ke liye recruitment desk chalati hai. Uski spreadsheet sahi titles ko galat kehti hai: `STAFF  NURSE.` jahan uske paas `Staff Nurse` hai.

**`mark_titles(answers)` likho.** Har answer ek dict hai:

- `id`: resume ka number.
- `read`: reader ne jo diya, text ya `None`.
- `accepted`: jo texts Meera maanti hai, khaali jab resume mein koi job nahi likhi.

`read` aur har accepted text ko is kram mein saaf karo:

1. `unicodedata.normalize("NFKC", text)`: juda hua letter `ﬁ` ya hard space aam ban jaata hai.
2. Chhote letters.
3. Kai spaces, tabs ya line breaks ki jagah ek space.
4. **Ant** se spaces aur `.` `,` `;` `:` hatao, shuru se spaces. Baaki nishaan rehte hain: `C++ trainer` aur `C trainer` ek nahi hain.

Answer sahi hai jab saaf `read` kisi saaf accepted text ke barabar ho. `accepted` khaali ho to tabhi sahi hai jab `read` `None` ho ya cleaning ke baad khaali. Jahan koi title accepted hai wahan `None` galat hai.

**Ek dict return karo** jisme ho:

- `right`: kitne.
- `wrong`: unki ids, kram se.
- `rescued`: kram se, un sahi answers ki ids jahan koi accepted text theek `read` jaisa likha nahi hai; sirf cleaning se mile. Jo isliye sahi hai ki kuch padha hi nahi gaya, wo kabhi nahi.
