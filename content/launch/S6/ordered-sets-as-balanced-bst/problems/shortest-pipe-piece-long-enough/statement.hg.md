Har request ke liye batao ki kitni length wala pipe tukda kaata gaya.

Store me pipe ke `n` tukde hain. Requests ek-ek karke aati hain, aur har ek ko length `L` chahiye.

- **Sabse chhota tukda jo kam se kam `L` lamba ho** uthao.
- Theek `L` kaato, aur bacha hissa `0` se lamba ho to wapas rakho. Baad ki requests use le sakti hain.
- Koi tukda itna lamba na ho, to kuch nahi badalta.

**Har request ke liye uthaye tukde ki kaatne se pehle wali length lautao, ya koi na mile to `-1`.**

Function `givePieces(pieces, needs)` likho (Python aur C me: `give_pieces`) jo ye jawab kram se lautaye.
