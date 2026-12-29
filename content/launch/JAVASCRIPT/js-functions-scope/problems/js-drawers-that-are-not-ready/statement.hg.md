**Function `makeWatcher(readers)` likho.** `readers` `d` functions ka array hai; har `read()` ek variable (drawer) ki value lautata hai. Kuch variables baaki se baad mein declare hote hain, isliye jaldi padhna fail ho sakta hai.

Wo `check()` naam ka function lautata hai. `check()` ki har call har drawer padhti hai aur ek string return karti hai: har drawer ke liye ek word, order mein, ek ek space se jude.

- `later` agar padhne par `ReferenceError` aaye.
- `broken` agar koi aur error aaye.
- `empty` agar value `undefined` hai.
- Baaki har value ke liye `=` aur uske baad `String(value)`.

Word ke ant mein `*` lagao agar ye drawer **is watcher ke pichhle check** mein `later` tha aur ab `later` nahi hai. Program inhi drawers ke do watchers banata hai, aur har ek sirf apne checks yaad rakhta hai.
