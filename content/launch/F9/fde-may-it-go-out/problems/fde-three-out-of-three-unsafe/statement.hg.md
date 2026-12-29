Har kind ki complaint ke liye batao ki uska test result abhi se pakka hai ya nahi, aur nahi to kitne aur labels se pakka ho sakta hai.

Ek food delivery naya complaint sorter test kar rahi hai. Product head Dipankar likhta hai, "Unsafe food: 100 percent!" Par wo teen mein se teen hain. Aisi complaint kam aati hai, aur har ek haath se label hoti hai.

**`settle(kinds, need, floor)` likho.**

- `kinds` har kind ko `[right, of]` se jodta hai: ab tak `of` complaints label hui, aur naye version ne unmein se `right` sahi ki.
- `need`: har kind `need` label ki hui complaints par judge hoti hai. Jiske paas pehle se zyada hain, wo unhi par.
- `floor`: kind paas hai agar ant mein **kam se kam** `floor` percent sahi hon, exact, bina rounding ke.

**Ek dict return karo**, har kind se `[verdict, more]` tak. Verdict hai:

- `"passes"` agar kind tab bhi paas ho jab baaki saari complaints galat niklein;
- `"fails"` agar wo tab bhi paas na ho jab baaki saari sahi niklein;
- `"cannot say"` warna.

Pehle do ke liye `more` 0 hai. `"cannot say"` ke liye wo aur complaints ki **sabse chhoti** ginti hai jiske baad verdict pakka ho sakta hai. Sabse achhi kismat wala case lo: ya to lagataar kaafi sahi, ya lagataar kaafi galat.
