Har hospital ke paas do servers hain: ek **trial** server, jahan naya version test hota hai, aur ek **live** server, jo wards use karte hain. Tirunelveli mein lab reports trial server par aa rahi thi aur live par nahi, aur do log ek ghante tak dono settings files padhte rahe. Ek hafte baad aur bura hua: trial server mein live wala text message account pada tha, aur 212 asli patients ko test message chala gaya.

Mr. Lobo har release se pehle ek comparison chahte hain.

**`compare(trial, live, may_differ, must_differ)` likho.** `trial` aur `live` dicts hain. Value phir se ek dict ho sakti hai, yaani *section*; baaki sab (number, text, `true`, `false`, `null`, list) *setting* hai. Setting ka path uske naam hain, `.` se jude hue, jaise `lab.wait_seconds`.

`may_differ` aur `must_differ` paths ki lists hain. Ek entry us path wali setting ko aur uske neeche ki saari settings ko **cover** karti hai: `lab` `lab.host` ko cover karta hai, par `label.size` ko nahi.

`{"at": path, "what": …}` ke roop mein batao:

- `only_trial` ya `only_live`: wo setting jo ek taraf hai aur doosri taraf nahi. Ye **hamesha** batani hai, lists kuch bhi kahen.
- `differs`: dono mein hai, values alag hain, aur koi list use cover nahi karti.
- `same`: dono mein hai aur value same hai, jabki `must_differ` use cover karta hai.

Do values tabhi same hain jab unka type bhi same ho: `5` aur `"5"` alag hain, aur `1` aur `true` bhi. Lists tab same hain jab unme wahi values usi order mein hon.
