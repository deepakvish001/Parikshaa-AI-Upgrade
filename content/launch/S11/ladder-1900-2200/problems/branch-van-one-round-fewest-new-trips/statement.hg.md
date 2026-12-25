Ek sari house ki `n` branches hain. `m` one-way transfers karne hain: transfer `i` ek bundle branch `u` se branch `v` le jata hai. Ek van ko **saare** transfers ek band chakkar me karne hain: wo kisi branch se chalti hai, trip ke baad trip karti hai (har trip wahin se shuru hoti hai jahan pichhli khatam hui), aur shuru wali branch par lautti hai. List ka har transfer theek ek baar hota hai. Van kisi bhi branch se kisi bhi doosri branch tak extra khaali trips bhi kar sakti hai.

**Kam se kam kitni extra trips se aisa chakkar ban sakta hai, wo trips batao.** Jis branch ka koi transfer nahi, wahan jaana zaroori nahi. Jo extra trip chali gayi wo chakkar ka hissa hai aur wo bhi theek ek baar use hoti hai.

Function `addTrips(n, from, to)` likho (Python aur C me: `add_trips`; Python me arrays ke naam `src` aur `dst` hain) jo extra trips ko jodiyon me lautaye. C me wo unhe `first` aur `second` me likhta hai aur ginti lautata hai.
