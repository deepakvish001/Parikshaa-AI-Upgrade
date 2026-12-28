Kai hospitals X-ray padhne ke liye do models use karte hain, A aur B. Har X-ray sirf **ek** model ne padha, aur kaunsa padhega ye random nahi chuna gaya. Har X-ray ki `c` conditions pata hain (machine, sharir ka hissa, kitna dhundhla, ...), whole numbers mein. Jin X-rays ki **saari** `c` conditions barabar hain, wo ek **group** hain.

Ek group ke andar dono models ka kaam barabar mushkil tha. Alag groups mein nahi. $n_g$ group $g$ mein X-rays ki ginti hai, aur $a_g$, $b_g$ wo hissa jo wahan A aur B ne sahi padha. Agar kisi model ne group mein kuch nahi padha, to wahan uska hissa **unknown** hai.

**`fair_gap(model, cond, right)` likho.** `model` mein A ke liye 0 aur B ke liye 1 hai, `cond` ek `(n, c)` integer array hai, `right` mein 0 aur 1 hain. Paanch numbers return karo:

1. `raw`: A ke saare X-rays ka sahi hissa minus B ke saare X-rays ka sahi hissa.
2. `shared`: `n` X-rays ka wo hissa jo un groups mein hai jahan **dono** models ne kuch padha. In groups ko $S$ kaho.
3. `fair`: gap jab dono models ke saamne X-rays ka ek hi mix ho, yaani $S$ ke saare X-rays (A ne padhe hon ya B ne). $S$ khaali ho to ye 0 hai.

$$\text{fair} = \frac{\sum_{g \in S} n_g (a_g - b_g)}{\sum_{g \in S} n_g}$$

4. aur 5. `low` aur `high`: gap ki sabse chhoti aur sabse badi value jab dono models ke saamne **saare** `n` X-rays ka mix ho. Jo hissa pata hai wo waisa hi rehta hai; unknown hissa 0 se 1 tak kuch bhi ho sakta hai.

Dono models ne kam se kam ek X-ray padha hai. Inputs ko mat badalna.
