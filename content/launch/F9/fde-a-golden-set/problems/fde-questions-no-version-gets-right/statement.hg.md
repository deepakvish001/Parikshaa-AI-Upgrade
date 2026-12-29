Har test run ka score do groups mein nikalo: core sawaal, aur wo hard sawaal jo baar baar fail hote hain.

Crop advice line apne AI helper ke har naye version ko unhi sawaalon par test karti hai. Kuch sawaal kisi version mein sahi nahi hote aur har score ko neeche kheenchte hain. Unhe phenkna ek asli kamzori ko chhupa dega, isliye unhe **alag** ginna hai.

**`score_runs(runs, out_after, back_after)` likho.** `runs` test runs hain, sabse purana pehle. Har ek sawaal ki id se `true` (achha jawab) ya `false` ka dict hai. Zaroori nahi ki har run har sawaal pooche.

1. Sawaal **core** group mein shuru hota hai.
2. Jo core sawaal lagataar `out_after` baar fail ho wo **hard** group mein chala jaata hai.
3. Jo hard sawaal lagataar `back_after` baar pass ho wo wapas core mein aata hai.
4. Jo run kisi sawaal ko nahi poochta wo uske liye kuch nahi badalta: silsila na tootta hai na badhta hai.
5. Run ko un groups ke saath gino **jaise wo us run se pehle the**. Sawaal uske baad hi group badalte hain.

Ek dict **return karo** jismein ho:

- `runs`: har run ke liye ek entry `{"core": [passed, asked], "hard": [passed, asked]}`;
- `hard`: aakhri run ke baad hard group ki ids, alphabetical order mein.
