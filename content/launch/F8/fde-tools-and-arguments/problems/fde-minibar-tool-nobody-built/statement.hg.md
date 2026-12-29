Shukravaar ki shaam ek guest ne hotel ke chat helper se minibar ke baare mein poocha. Model ne `check_minibar` call kiya. Aisa koi tool hai hi nahi, program error dekar ruk gaya, aur guest ko khaali screen dikhi. Usi jawab mein taxi bhi maangi gayi thi, aur wo kabhi nahi aayi.

**`answer_turn(tools, calls)` likho.** `tools` ek dict hai, tool ke naam se uske function tak, jo arguments ka ek dict leta hai. `calls` wo hai jo model ne ek turn mein maanga: dicts jinme `"id"`, `"tool"` aur `"args"` hain. Har call ke liye ek dict return karo, kram se.

Agar naam table mein hai, to tool chalao aur `{"id": ..., "ok": True, "result": ...}` return karo.

Agar nahi hai, to is call ke liye **kuch bhi mat** chalao, aur agli call par jao. `{"id": ..., "ok": False, "error": "unknown_tool", "did_you_mean": ..., "tools": [...]}` return karo:

- `"tools"` mein table ke saare naam hain, sorted;
- `"did_you_mean"` wo tool hai jiska naam same ho jab tum dono naamon mein capital letters, spaces, `-`, `_` aur `.` ko ignore karo. Aisa koi na ho to ye `None` hai.

Jo tool sirf milta julta hai uska naam batao, use chalao kabhi nahi: faisla model karega. Program tumhare jawab print karta hai, aur ye bhi ki kaunse tools sach mein chale.
