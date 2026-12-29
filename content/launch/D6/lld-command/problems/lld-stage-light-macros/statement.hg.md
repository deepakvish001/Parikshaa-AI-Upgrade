**`SetLevel` aur `Macro` classes likho**, taaki bahut saari commands ek hi command ki tarah chal sakein aur undo ho sakein.

`Command` interface diya hua hai, jisme `run()` aur `undo()` hain, aur stage ke lamps ke liye `Board` class bhi: `get(lamp)` lamp ka level return karta hai (shuru mein `0`), aur `set(lamp, level)` use badalta hai.

- `SetLevel(board, lamp, level)`: ek command. `run()` lamp ko `level` par set karta hai. `undo()` use us level par wapas le jaata hai jo us run se theek pehle tha.
- `Macro()`: ye bhi ek command hai, shuru mein khaali.
  - `add(command)` ek command ant mein jodta hai. Wo koi bhi command ho sakti hai, doosra macro bhi.
  - `run()` apni commands ko jodne ke kram mein chalata hai.
  - `undo()` un commands ko undo karta hai jo uske sabse naye run ne chalayi thi, aakhri wali pehle. Us run ke baad judi commands ko nahi chhedta.

Dono classes ke liye:

- **Ek hi object kai baar chal sakta hai.** Har `undo()` us sabse naye run ko wapas leta hai jo abhi undo nahi hua, isliye do run ke liye do undo chahiye.
- Aisa koi run na ho to `undo()` kuch nahi karta.

Macro ke andar ka macro ek hi object rehta hai: usme baad mein jo judta hai, wo bhi tab se bahar wale macro ke saath chalta hai.

Program ke paas apni ek command hai, `Say`. Wo `run()` mein apna word diary mein likhti hai, aur `undo()` mein `un-` ke saath wahi word.
