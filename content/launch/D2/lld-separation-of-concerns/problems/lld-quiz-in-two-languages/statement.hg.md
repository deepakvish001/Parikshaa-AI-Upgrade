**Screen ke words `Quiz` class se bahar nikaalo**, taaki wahi quiz English aur Hinglish dono bol sake.

Purana quiz starter mein tumhare hisse mein hai. Wo English sentences return karta hai, aur extra points tay karne ke liye apna hi pichhla sentence padhta hai.

Diya hua hai interface `Presenter`, jisme `show(result)` ek line return karta hai, aur class `Result(kind, gained, score, lives, over)`.

`Quiz(key, lives)`: `key` mein har question ka sahi letter hai, jaise `abca`. `answer(letter)` agle question ka jawab deta hai aur ek `Result` return karta hai:

- Sahi jawab ka kind `right` hai. Usse `10` points milte hain, ya `15` jab is quiz mein theek pehle wala jawab bhi sahi tha.
- Galat jawab ka kind `wrong` hai, `0` points milte hain aur ek life jaati hai.
- Dono ke baad agla question aata hai. Koi question ya koi life na bache to quiz khatam hai.
- Quiz pehle se khatam ho to kind `closed` hai, `gained` `0` hai, aur kuch nahi badalta.
- `score`, `lives` aur `over` batate hain ki is jawab ke baad kya haal hai. Diya hua result baad mein kabhi nahi badalta.

`EnglishPresenter()` aur `HinglishPresenter()` result ko words mein badalte hain:

| kind | English | Hinglish |
|---|---|---|
| `right` | `right, 10 points, score 25` | `sahi, 10 ank, score 25` |
| `wrong` | `wrong, 2 lives left` | `galat, 2 jaan baaki` |
| `closed` | `the quiz is over, score 25` | `quiz khatam hai, score 25` |

Ek life ke liye English `1 life left` kehti hai. Jab `right` ya `wrong` jawab se quiz khatam ho, to usi line mein aage ` - the end, score 25` ya ` - samaapt, score 25` aata hai.

Program kai quiz chalata hai, beech mein presenter badalta hai, purane results phir dikhata hai, aur uske paas apna ek presenter bhi hai.
