Asha Pune ke ek railway station par cycle stand chalati hai. Uske paas 50 tokens hain, 1 se 50 tak numbered. Raat ko wo wapas aaye tokens ginti hai. Ek number gaayab hai, aur ek number do baar aaya, kyunki ek ladke ne uski copy bana li. Wo numbers kaunse hain?

Aasan tareeka 50 counters ka doosra array use karta hai: O(n) extra memory. Kya hum ye sirf token array aur kuch variables se kar sakte hain?

Haan. Array me n jagah hain, aur values 1 se n hain. To value v ki ek natural seat hai: index v - 1. Array khud apni hash table ban sakta hai. Ye chapter aisi tricks ke baare me hai. Ye **in place** kaam karti hain, O(1) extra memory ke saath:

- **Index as hash:** har value ko uski seat par bhejo (cyclic sort).
- **Marking:** sign palto, ya n jodo, taaki "dekha gaya" note ho.
- **Three-colour partition:** 0s, 1s aur 2s ko 1 pass me sort karo.
- **Majority vote:** aadhe se zyada jagah wali value 2 variables se dhoondho.
- **Floyd's cycle walk:** array badle bina dohraayi value dhoondho.

Ek imaandar baat: jab dono limit me fit hon, to judge O(1) extra memory aur O(n) extra memory me fark nahi kar sakta. Isliye ye tricks sabse zyada interviews me kaam aati hain, jahan "ab O(1) space me karo" ek aam follow-up hai, aur tight memory limits me.

> **Note:** "O(1) extra space" me input array khud kabhi nahi gina jaata. Wo sirf use ginta hai jo tum uske saath jodte ho.
