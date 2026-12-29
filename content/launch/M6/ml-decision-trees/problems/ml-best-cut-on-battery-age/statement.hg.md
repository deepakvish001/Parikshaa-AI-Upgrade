Gini impurity se wo age threshold nikaalo jo purane scooters ke faults ko sabse achhe se alag kare.

Cut `age <= cut` wale har scooter ko left aur baaki ko right bhejta hai. Jis group mein fault $c$ ka hissa $p_c$ ho uska mix hai

$$\text{mix} = 1 - \sum_{c} p_c^2$$

aur $n$ mein se $n_L$ aur $n_R$ ke group banane wale cut ka

$$\text{score} = \frac{n_L}{n} \cdot \text{mix}_L + \frac{n_R}{n} \cdot \text{mix}_R$$

jahan $\text{mix}_L$, $\text{mix}_R$ left aur right ke mix hain. Chhota behtar. Sirf ye cuts allowed hain:

- sorted kram mein do **alag** padosi ages ke theek beech mein;
- har group mein kam se kam `min_part` scooters.

**`best_cut(age, fault, k, min_part)` likho.** `age` 1-D float array hai, `fault` 0 se `k - 1` values wala 1-D integer array. **Sabse chhote score wala allowed cut aur wo score return karo.** Sabse chhote se `1e-9` ke andar wale scores barabar; unme **sabse chhota cut** do. Koi cut allowed na ho to `-1` aur poori dukaan ka mix return karo. Inputs mat badalna.
