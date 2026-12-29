Compare karo ki Python ka `round` half ko kaise leta hai aur half ko **upar** round karna kaise alag hai.

Har innings ke baad scoreboard dikhata hai:

- `avg`: ab tak ke saare scores ka average (total ko innings ki ginti se divide karke), Python ke `round` se round kiya hua;
- `ten`: ab tak ka total, `round(total, -1)` se nazdeeki das tak round kiya hua.

Score negative ho sakta hai. Players half ko upar round karte hain: `2.5` `3` banta hai aur `-2.5` `-2` banta hai.

**Function `scoreboard(scores)` likho.** **Ye do cheezein return karta hai:** har innings ke baad ke pair `(avg, ten)` ki list, aur un innings ki ginti jahan players ka average `avg` se alag hai.
