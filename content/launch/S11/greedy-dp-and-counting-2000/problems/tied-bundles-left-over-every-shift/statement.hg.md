Cash bundles ek ke baad ek aate hain, bundle `i` ka **level** `a[i]` hai. Har naya bundle ek pile ke upar rakha jaata hai. Phir, **jab tak upar wale do bundles ka level** `v` **same ho**, unhe baandh kar level `v + 1` ka ek bundle banta hai. Sirf upar wale do hi bandh sakte hain.

**Shift** paas-paas ke bundles ka non-empty block hai, aur har shift khaali pile se shuru hoti hai.

**Saari `n·(n+1)/2` shifts ke ant me pile me bache bundles ki ginti jodo.**

Function `totalLeft(a)` likho (Python aur C me: `total_left`).
