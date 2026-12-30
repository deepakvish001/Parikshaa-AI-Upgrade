**Ek patang game ke liye class `Board` likho: wo players ko score ke hisaab se shards par rakhta hai, aur kam entries padh kar ranks, padosi aur top nikaalta hai.**

Program ek `Board(cuts, shards)` banata hai. Shard 0 me sabse chhote scores hain. `shards[i]` un scores ke liye hai jo `cuts[i]` se shuru hote hain aur `cuts[i + 1]` se chhote hain; aakhri shard ki koi upper limit nahi hai. `cuts[0]` 0 hai, aur cuts badhte jaate hain.

**Board ka order:** bada score pehle; barabar scores naam ke alphabetical order me.

Chaar methods likho:

- `set_score(player, score)`: player ka score ab `score` hai, pehle se bada ya chhota, ya wahi. Jo naam pehle nahi dekha, wo naya player hai. Iske baad player ki theek ek entry ho, us score wale shard par.
- `rank(player)`: `1 +` un players ki ginti jinka score is player se **bada** hai (barabar nahi), isliye barabar scores ka rank ek hi hai. Anjaan player ke liye `None`.
- `top(n)`: board ki pehli `n` entries, ya kam hon to saari.
- `around(player, n)`: player ki apni entry, aur board ke order me usse theek pehle ki zyada se zyada `n` aur theek baad ki zyada se zyada `n` entries, chahe wo doosre shards par hon. Anjaan player ke liye `[]`.

`top` aur `around` board ke order me list lautate hain; ek entry `(player, score)` tuple hai.

**Shard** diya hua hai aur sirf apni entries jaanta hai, board ke order me rakhi hui:

- `put(player, score)` ek entry jodta hai; wo purani entry nahi dhoondhta. `drop(player, score)` theek yahi entry nikaalta hai, jo wahan honi chahiye.
- `size()` entries ki ginti hai.
- `higher(score)` un entries ki ginti hai jinka score isse bada hai (barabar nahi).
- `place(player, score)` is entry se pehle ki entries ki ginti hai.
- `read(start, count)` position `start` (0 pehli hai) se zyada se zyada `count` entries lautata hai, aur ant ke baad `[]`. `start` 0 ya zyada hona chahiye.

**Padhne ki limits.** Ek call me saare shards ke `read` se lauti entries jodi jaati hain: zyada se zyada `rank` ke liye 0, `top(n)` ke liye `n`, `around(player, n)` ke liye `2 * n + 1`. `set_score` aur shard ke baaki methods ki koi limit nahi. `Board` har player ka score yaad rakh sakta hai.

**Java, C++ aur JavaScript me.**

- `set_score` ka naam `setScore` hai. Shard ke methods ke naam wahi hain; C++ me `shards` me pointers hain: `shards[i]->size()`.
- Java aur C++: entry ek `Entry` hai jisme `player` aur `score` hain. JavaScript: `{ player, score }` jaisa object.
- Anjaan player ke liye `rank` Java aur JavaScript me `null` lautata hai aur C++ me `nullopt`.
