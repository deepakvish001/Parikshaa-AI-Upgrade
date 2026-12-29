Paise bachane ke liye firm ka helper apne jawab save karta hai. Is hafte do logon ke phone aaye.

- Nikhil, ek junior, ne poocha "what is the latest on the port case" aur ek secret offer ke baare mein padh liya. Offer wali file sirf partners ke liye khuli hai.
- Ek ghante baad Leela, ek partner, ne wo sawaal poocha jo unse pehle ek junior pooch chuka tha. Unhe `No file found` mila, jabki us par teen files unke liye khuli hain.

`answer` ka pehla version starter mein hai. **Dhoondho kya galat hai aur theek karo.**

**`answer(person, question, find, model, saved, k)`** is person ke liye text return karta hai.

- `find(question)` files ke wo parts deta hai jo sawaal se mel khaate hain, sabse achha pehle, **poori firm se**, jaise wo is pal hain. Iska koi kharcha nahi. Part ek dict hai: `id`, `rev` (text badalne par har baar badhta hai), `text` aur `readers`, logon aur groups ke naam. Person part tab padh sakta hai jab `readers` mein uska `name` ho ya uska koi ek group (`groups`).
- Jawab un pehle `k` parts se likha jaata hai **jo ye person abhi padh sakta hai**. Ek bhi na ho to `"No file found"` return karo aur model ko call mat karo.
- `model(question, parts)` text likhta hai. Isme paise lagte hain. `parts` unhi parts ki list honi chahiye, sabse achha pehle.
- `saved` ek dict hai jo calls ke beech bana rehta hai. Keys aur values jaisi chaho rakho.

**Model ko kab call nahi karna hai:** jab wo isi sawaal (wahi text) ka jawab inhi parts se de chuka ho, usi `id` aur `rev` ke saath, usi kram mein. Tab wahi text dobara return karo, **poochhne wala koi bhi ho**. Baaki har haal mein use ek baar call karo.
