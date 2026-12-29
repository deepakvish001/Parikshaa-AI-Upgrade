Aisa tree builder theek karo jo bina error ke chalta hai par bade dher se **ek ya do loans** kaat-ta rehta hai, aur baaki utna hi mila-jula rehta hai. Ek hi galti hai; padhna, print karna aur node order sahi hain.

`build_tree(X, y, max_depth)`: `X` ka shape `(n, p)` poore numbers; `y` mein 0 aur 1 (1 = paisa wapas nahi). Ones ka hissa $q$ wale dher ki impurity $2q(1-q)$.

- Root mein saare loans, depth 0. Node **leaf** hai jab saare loans ka `y` same ho, depth `max_depth` ho, ya kisi feature mein do alag values na hon.
- Baaki node `x[feature] <= threshold` poochta hai: yes left. Threshold node mein feature ki do padosi alag values ka beech hai, isliye `.0` ya `.5` par khatam hota hai.
- Best sawaal: node ka ek loan random nikaalo, sab barabar mauke se, aur jis child mein wo jaata hai uski impurity dekho. Us number ki **expected value** sabse chhoti honi chahiye.
- Sabse chhoti se `1e-9` ke andar wali expected values barabar: sabse chhota feature, phir sabse chhota threshold.

**Har node ka ek tuple `(feature, threshold, loans, ones)` wali list return karo:** pehle node, phir uske left child ke neeche sab, phir right child ke. Leaf ka feature `-1` aur threshold `0`.
