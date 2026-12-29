Do servers ki settings mein har shak wala fark, aur har shak wali barabari, ki list banao.

Har hospital mein testing ke liye ek **trial** server hai aur wards ke liye ek **live** server. Ek baar lab reports sirf live par ruki. Ek baar trial server mein live wala text message account tha, aur asli patients ko test message chale gaye.

**`compare(trial, live, may_differ, must_differ)` likho.** `trial` aur `live` dicts hain. Value phir se ek dict ho sakti hai, yaani *section*; baaki sab (number, text, `true`, `false`, `null`, list) *setting* hai. Setting ka path uske naam hain, `.` se jude hue, jaise `lab.wait_seconds`.

`may_differ` aur `must_differ` paths ki lists hain. Ek entry us path wali setting ko aur uske neeche ki saari settings ko **cover** karti hai: `lab` `lab.host` ko cover karta hai, par `label.size` ko nahi.

`{"at": path, "what": …}` ki **list return karo**, jahan `what` ye hai:

- `only_trial` ya `only_live`: setting sirf ek taraf hai. Ye **hamesha** batani hai, lists kuch bhi kahen.
- `differs`: dono mein hai, values alag hain, aur koi list use cover nahi karti.
- `same`: dono mein hai aur value same hai, jabki `must_differ` use cover karta hai.

Do values tabhi same hain jab type bhi same ho: `5` aur `"5"` alag hain, aur `1` aur `true` bhi. Lists tab same hain jab unme wahi values usi order mein hon.
