Record room me `n` case files ek row me khadi hain. File `i` me `x_i` pages hain aur wo `y_i` din se wait kar rahi hai.

**Bundle** matlab saath-saath khadi files ka group. Registrar bundle ko judge ke paas tabhi bhejta hai jab ye sab sach ho:

- usme kam se kam `K` files hon;
- pages ka **average** kam se kam `P` ho;
- waiting days ka **average** kam se kam `Q` ho.

Average exact hota hai, koi rounding nahi. **Bheje ja sakne wale bundles gino.** Do bundles alag hain agar unki pehli file ya aakhri file alag ho.

Function `countBundles(x, y, K, P, Q)` likho (Python aur C me: `count_bundles`) jo ye ginti lautaye.
