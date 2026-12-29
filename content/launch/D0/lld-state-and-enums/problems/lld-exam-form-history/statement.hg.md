**`ExamForm` class likho**: ek form jo draft se locked tak jaata hai, sirf sahi insaan ko use badhane deta hai, aur har move yaad rakhta hai.

Diye hue hain `State` enum (`DRAFT`, `SUBMITTED`, `CORRECTED`, `LOCKED`), `Result` enum (`OK`, `WRONG_STATE`, `WRONG_PERSON`, `NO_CENTRE`) aur `Move(who, before, after)` class: form kisne badhaya, aur uske pehle aur baad ki state.

`ExamForm(student)` `DRAFT` mein shuru hota hai, bina exam centre ke. Ye methods ek `Result` return karte hain:

- `setCentre(who, centre)`: `DRAFT` mein, student ke haath. Centre likhta ya badalta hai. Ye move nahi hai.
- `submit(who)`: `DRAFT` se `SUBMITTED`, student ke haath. Centre na ho to: `NO_CENTRE`.
- `correct(who, centre)`: `SUBMITTED` se `CORRECTED`, student ke haath. Ye centre badal deta hai.
- `lock(who)`: `SUBMITTED` ya `CORRECTED` se `LOCKED`, student ko chhodkar koi bhi.
- `unlock(who)`: `LOCKED` se, **sirf wahi insaan jisne aakhri baar lock kiya**. Form us state mein wapas jaata hai jo us lock se pehle thi.

**Checks is kram mein hote hain**: pehle state, phir insaan, phir centre. Jo pehla fail ho wahi jawab hai, aur tab kuch nahi badalta aur kuch yaad nahi rakha jaata.

- `state()` state return karta hai, `centre()` centre ya khaali text.
- `history()` ab tak ke saare moves ki nayi list deta hai, sabse purana pehle; `unlock` bhi ek move hai. Program mili hui list ko khaali kar deta hai, aur form ko iska pata na chale.

Python mein method ka naam `set_centre` hai.
