**Dhoondho ki `answer` (starter mein) mein kya galat hai aur theek karo: jawab save karne wala helper kuch logon ko galat jawab deta hai.**

Ek law firm mein ek junior ne us file ka secret offer padh liya jo sirf partners ke liye khuli hai. Ek ghante baad ek partner ne wo poocha jo pehle ek junior pooch chuka tha, aur use `No file found` mila, jabki us par teen files uske liye khuli hain.

`answer(person, question, find, model, saved, k)` ko aise chalna chahiye:

- `find(question)` files ke wo parts deta hai jo sawaal se mel khaate hain, sabse achha pehle, **poori firm se**, jaise wo abhi hain. Iska kharcha nahi. Part ek dict hai: `id`, `rev` (text badalne par har baar badhta hai), `text` aur `readers`, logon aur groups ke naam.
- Person part tab padh sakta hai jab `readers` mein uska `name` ho ya uska koi ek group (`groups`).
- Jawab un pehle `k` parts se likha jaata hai **jo ye person abhi padh sakta hai**. Ek bhi na ho to `"No file found"` return karo aur model ko call mat karo.
- `model(question, parts)` text likhta hai aur paise leta hai. `parts` unhi parts ki list honi chahiye, sabse achha pehle.
- `saved` ek dict hai jo calls ke beech bana rehta hai. Keys aur values jaisi chaho rakho.

**Model ko call mat karo** jab wo isi sawaal (wahi text) ka jawab inhi parts se de chuka ho: wahi `id` aur `rev`, usi kram mein. Wahi text dobara return karo, **poochhne wala koi bhi ho**. Baaki har haal mein use ek baar call karo.

**Is person ke liye text return karo.**
