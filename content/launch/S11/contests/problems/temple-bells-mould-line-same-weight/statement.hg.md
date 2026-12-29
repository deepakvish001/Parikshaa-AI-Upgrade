Moulds ek tree banate hain: mould `1` sabse purana hai, aur baaki har mould `i` kisi purane mould `p[i]` se copy hua tha. Mould `i` wali ghanti ka wazan `w[i]` units hai.

Order ghantiyon ki ek **line** hai: tree me mould `u` se mould `v` tak ke path ki saari ghantiyan, dono sire milakar. Line ki har ghanti ka wazan ek jaisa `T` hona chahiye, `T` tumhara chuna hua poora number. Ghanti me ek unit jodne ka kharch `a` coins hai; ek unit ghisne ka `b` coins.

**Har order ke liye sabse kam total kharch nikalo.** Order sirf daam ka sawaal hai: koi ghanti sach me nahi badalti, isliye har order `w` ke wazan se shuru hota hai.

Function `recastCost(w, parent, orders)` likho (Python aur C me: `recast_cost`) jo har order `(u, v, a, b)` ka kharch lautaye.
