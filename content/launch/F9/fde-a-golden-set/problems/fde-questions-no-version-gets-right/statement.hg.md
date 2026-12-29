Ek crop advice line apne AI helper ke har naye version ko unhi sawaalon par test karti hai. Kuch ke liye photo ya mitti ki report chahiye, aur koi version unhe sahi nahi karta. Wo har score ko neeche kheenchte hain, aur team ne number dekhna hi chhod diya hai. Unhe phenk dena ek asli kamzori ko chhupa dega. Isliye unhe **alag** ginna hai.

**`score_runs(runs, out_after, back_after)` likho.** `runs` test runs hain, sabse purana pehle. Har ek sawaal ki id se `true` (achha jawab) ya `false` ka dict hai. Zaroori nahi ki har run har sawaal pooche.

- Sawaal **core** group mein shuru hota hai.
- Jo core sawaal lagataar `out_after` baar fail ho wo **hard** group mein chala jaata hai.
- Jo hard sawaal lagataar `back_after` baar pass ho wo wapas core mein aata hai.
- Jo run kisi sawaal ko nahi poochta wo uske liye kuch nahi badalta: silsila na tootta hai na badhta hai.

Run ko un groups ke saath gino **jaise wo us run se pehle the**, aur sawaal uske baad hi hatao. Warna sawaal usi run mein core se nikal jaayega jismein wo fail hua, aur core score isliye badhega kyunki helper kharaab hua.

Ek dict lautao jismein `runs` ho, har run ke liye ek entry `{"core": [passed, asked], "hard": [passed, asked]}`, aur `hard`, yaani aakhri run ke baad hard group ki ids alphabetical order mein.
