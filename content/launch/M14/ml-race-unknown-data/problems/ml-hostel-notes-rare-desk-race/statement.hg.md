Ek bade hostel mein chhote complaint notes aate hain, aur har note `k` mein se ek desk par jaana chahiye: mess, paani, bijli waghera, jinke number `0` se `k - 1` hain. Likhne walon ka naam chhupa rahe, isliye har word ko ek code word se badal diya gaya hai, har baar usi se.

Pichhle saal ke notes ke saath wo desk bhi likhi hai jisne kaam kiya. Ek desk ko zyadatar notes milte hain aur shaant desks ko bas muththi bhar. Note ke zyadatar words roz ke words hain jo har desk par aate hain, aur kabhi kabhi note mein kisi doosri desk ka word bhi aa jaata hai.

Warden ne do cheezein aazmayi: har note sabse vyast desk ko bhejna, aur us purane note ki desk copy karna jisse sabse zyada words milte hon. Dono baar shaant desks naaraaz huin.

**`route_notes(notes, desk, k, fresh)` likho.** `notes` aur `fresh` notes ki lists hain, ek note words ki list hai, aur `desk` array mein har purane note ki desk hai. Har naye note ke liye ek desk number return karo.

Har desk ki ginti barabar hai, chahe use kitne bhi kam notes milte hon. Desk $c$ ke liye $h_c$ wo notes hain jo tumne wahan sahi bheje, $s_c$ wo saare notes jo tumne wahan bheje, aur $r_c$ wo saare notes jo sach mein wahan ke hain:

$$F_c = \frac{2 h_c}{s_c + r_c} \qquad \text{score of a case} = \frac{1}{k} \sum_{c=0}^{k-1} F_c$$

Naye notes mein har desk ke kam se kam 3 notes hain. File ka score uske cases ka seedha mean hai.

**Bar: file ka score kam se kam `0.7`.** Koi bhi tareeka chalega, aur tumhara output dikhaye gaye output jaisa hona zaroori nahi. Har case ke apne words hain aur apni vyast desk.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
