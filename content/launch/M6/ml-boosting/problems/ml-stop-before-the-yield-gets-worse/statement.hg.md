Error logs se nikaalo ki har training run kahan rukni chahiye thi. Log mein `R` rounds wale `K` runs hain; rounds 1 se gine jaate hain.

- Round **gina jaata hai** jab uski error finite ho aur ya to run ki pehli finite error ho, ya aakhri gine round ki error se `gain` se **zyada** kam ho. `gain` ke `0.000000001` ke andar wali girawat barabar hai, isliye nahi gini jaati.
- `nan`, `inf` aur `-inf` toote rounds se aate hain. Ye kabhi nahi gine jaate.
- Run us pehle round ke theek baad rukti hai jahan lagaatar `patience` rounds nahi gine gaye, pehle gine round se pehle wale bhi shaamil. Aisa na ho to round `R` ke baad rukti hai.

**`read_runs(curves, patience, gain)` likho.** `curves` ka shape `(K, R)`, har run ki ek row. `(K,)` shape ke **chaar arrays return karo**:

- `best`: stop tak aakhri gina round, koi na ho to 0 (rakhe jaane wale trees);
- `stop`: wo round jiske baad run rukti hai;
- `wasted`: `stop - best`;
- `missed`: round `best` ki error minus **poori** row ki sabse chhoti finite error, stop ke baad wali bhi. `best` 0 ho to 0.

Inputs mat badalna.
