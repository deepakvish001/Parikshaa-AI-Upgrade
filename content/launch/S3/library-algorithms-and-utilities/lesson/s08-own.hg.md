Code khud likho jab:

- **Java me aisa function nahi:** `next_permutation`, pehla match lautane wala lower bound, array par `unique`, `partial_sum`.
- **Sawaal "≥ x" nahi hai.** Answer par binary search, jaise "sabse chhoti speed jo time par khatam kare", array nahi balki 1 se 10^9 tak ke numbers par haan-ya-na test khojta hai.
- **Library aisi cost chhupati hai jo aap nahi de sakte,** jaise sirf `Collections.max` bulane ke liye 10^6 values ko `List<Integer>` me box karna.
- **Aapse andar dikhane ko kaha jaaye.** Interviewers aksar pehle binary search ya next permutation haath se maangte hain.

Phir library ka contract copy karo: half-open range, "pehla element ≥ x", aur koi na ho to n, taaki aap apne wale ko library se test kar sako.
