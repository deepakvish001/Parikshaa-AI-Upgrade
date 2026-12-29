Har nayi complaint note ko `k` mein se ek desk (`0` se `k - 1`) par bhejo, aur kam note wale desks par bhi achha karo.

**`route_notes(notes, desk, k, fresh)` likho.** `notes` aur `fresh` notes ki lists hain, note words ki list, `desk` har purani note ka desk. Har fresh note ka ek desk return karo.

Data ke baare mein: words code words hain (same word, same code). Ek desk ko zyadatar notes milte hain, shaant desks ko sirf thode. Note ke zyadatar words aam hain jo har desk par aate hain, aur kabhi-kabhi doosre desk ka word bhi. Sab kuch busy desk par bhejna, ya sabse zyada common words wali purani note ka desk copy karna, dono shaant desks par fail hue.

Har desk barabar gina jaata hai. Desk $c$ ke liye: $h_c$ sahi bheje notes, $s_c$ wahan bheje saare, $r_c$ wahan ke asli saare:

$$F_c = \frac{2 h_c}{s_c + r_c} \qquad \text{score of a case} = \frac{1}{k} \sum_{c=0}^{k-1} F_c$$

Har desk ke kam se kam 3 fresh notes hain. File score cases ka mean hai.

**Bar: file score kam se kam `0.7`.** Koi bhi method chalega; output match hona zaroori nahi. Har case ke apne words aur busy desk hain.
