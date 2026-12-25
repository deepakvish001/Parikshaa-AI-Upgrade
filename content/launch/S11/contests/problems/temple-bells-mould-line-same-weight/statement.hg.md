Ek ghanti foundry apne saancho (moulds) ka family tree rakhti hai. Mould `1` sabse purana hai. Baaki har mould `i` kisi ek purane mould `p[i]` se copy hua tha, isliye moulds ek tree banate hain. Mould `i` wali ghanti ka wazan `w[i]` units hai.

Ek mandir ghantiyon ki ek **line** order karta hai: tree me mould `u` se mould `v` tak ke path ki saari ghantiyan, dono sire milakar. Tangne se pehle line ki har ghanti ka wazan ek jaisa `T` hona chahiye, jahan `T` tumhara chuna hua poora number hai. Ghanti me ek unit metal jodne ka kharch `a` coins hai. Ek unit ghisne (file karne) ka kharch `b` coins hai.

**Har order ke liye sabse kam total kharch nikalo.** Order sirf daam ka sawaal hai: koi ghanti sach me nahi badalti, isliye har order `w` ke wazan se shuru hota hai.

Function `recastCost(w, parent, orders)` likho (Python aur C me: `recast_cost`) jo har order `(u, v, a, b)` ka kharch lautaye.
