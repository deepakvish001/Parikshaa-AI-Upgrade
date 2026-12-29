**`answer_turn(tools, calls)` likho: ek turn ki har tool call ka jawab do, tab bhi jab model aisa tool maange jo hai hi nahi.**

Hotel ke model ne `check_minibar` call kiya, jo kisi ne banaya hi nahi tha. Program ruk gaya, aur usi turn mein maangi gayi taxi kabhi nahi aayi.

- `tools` ek dict hai, tool ke naam se uske function tak, jo arguments ka ek dict leta hai.
- `calls` dicts ki list hai, jinme `"id"`, `"tool"` aur `"args"` hain.

**Har call ke liye ek dict return karo, kram se.**

Agar naam table mein hai, to tool chalao aur `{"id": ..., "ok": True, "result": ...}` do.

Agar nahi hai, to is call ke liye **kuch bhi mat** chalao aur `{"id": ..., "ok": False, "error": "unknown_tool", "did_you_mean": ..., "tools": [...]}` do:

- `"tools"` mein table ke saare naam hain, sorted;
- `"did_you_mean"` wo tool hai jiska naam same ho jab tum dono naamon mein capital letters, spaces, `-`, `_` aur `.` ko ignore karo, ya `None`. Aise tool ka sirf naam batao, use chalao kabhi nahi.

Program tumhare jawab print karta hai, aur ye bhi ki kaunse tools sach mein chale.
