Ek studio badi photos theek karna chahta hai, par uske model ki memory khatam ho jaati hai. Isliye ek encoder pehle har photo ko numbers ke chhote block mein badalta hai, aur model wahin kaam karta hai. Machine kiraye par lene se pehle studio alag size ki `N` photos ka hisaab lagana chahta hai.

1. **Chhota block.** Photo mein `H` rows, `W` columns aur 3 colours hain. Encoder `f` rows se ek row aur `f` columns se ek column banata hai, har jagah `z` numbers ke saath. Side `f` ka multiple na ho to photo ko us side par pehle lamba kiya jaata hai, isliye division **upar round** hoti hai. Block mein `h` rows aur `w` columns hain.
2. **Bachat.** `saved` hai `3 * H * W`, photo ki asli sides ke saath, bhaag `z * h * w`.
3. **Levels.** Model mein `L` levels hain. Level 0 ki sides `h` aur `w` hain. Har agla level dono sides ko aadha karta hai, **upar round** karke.
4. **Tokens.** Har level par block ko `p` by `p` ke squares mein kaata jaata hai. Border par kata hua square poora gina jaata hai, isliye dono sides bhaag `p` phir se **upar round** hoti hain. Har square ek token hai.
5. **Memory.** Level `i` mein `blocks[i]` attention layers hain. Ek layer mein `heads` heads hain, aur har head tokens by tokens ki table rakhta hai, har number ke liye `size` bytes. `memory` ek photo ke liye saare levels ki saari layers ka sum hai.
6. **Batch.** `fits` is photo ki sabse zyada copies ki ginti hai jinki memory milakar `room` bytes se zyada na ho. Ye `0` bhi ho sakta hai.

**`photo_room(photos, f, z, p, blocks, heads, size, room)` likho.** `photos` shape `(N, 2)` ka integer array hai, har row mein `H` aur `W`; `blocks` shape `(L,)` ka integer array hai jisme kam se kam ek value 0 se upar hai. Paanch arrays return karo: sides `h`, `w` shape `(N, 2)` mein, `saved` shape `(N,)` mein, tokens shape `(N, L)` mein, `memory` shape `(N,)` mein aur `fits` shape `(N,)` mein. `saved` ko chhod kar sab mein exact whole numbers hain, aur `memory` $10^{18}$ ke paar ja sakti hai.
