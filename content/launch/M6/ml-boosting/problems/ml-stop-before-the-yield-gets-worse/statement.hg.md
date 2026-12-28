Ek paidawar model har round mein ek tree jodta hai. Har round ke baad hum alag rakhe kheton par uska error naapte hain, quintal mein. Raat ke log mein aise `K` runs hain, har ek `R` rounds ka. Har run aakhri round tak chalta raha. **Log padho aur batao ki har run ko kahan rok dena chahiye tha.**

Rounds 1 se gine jaate hain. Run ko left se right in rules ke saath padho:

- Ek round tab **counts** hota hai jab uska error finite number ho aur wo run ka pehla finite error ho, ya wo pichhle counted round ke error se `gain` se **zyada** kam ho. Jo giravat `gain` ke `0.000000001` ke andar ho wo uske barabar hai, isliye count nahi hoti.
- `nan`, `inf` aur `-inf` kharab round se aate hain. Wo kabhi count nahi hote.
- Run us pehle round ke turant baad rukta hai jahan lagataar `patience` rounds count nahi hue. Pehle counted round se pehle ke rounds bhi isme shaamil hain. Agar aisa kabhi na ho, to wo round `R` ke baad rukta hai.

**`read_runs(curves, patience, gain)` likho.** `curves` ka shape `(K, R)` hai, har row ek run. `(K,)` shape ke chaar arrays return karo:

- `best`: rukne tak ka aakhri counted round, ya 0 agar koi nahi hua. Yahi rakhe jaane wale trees ki ginti bhi hai;
- `stop`: wo round jiske baad run rukta hai;
- `wasted`: `stop - best`, jo trees bane aur phenk diye gaye;
- `missed`: round `best` ka error minus **poori** row ka sabse chhota finite error, rukne ke baad wale bhi. `best` 0 ho to ye 0 hai.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
