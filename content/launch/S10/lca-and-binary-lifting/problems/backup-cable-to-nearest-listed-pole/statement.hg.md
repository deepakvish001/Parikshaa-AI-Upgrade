Ek bijli board ke `n` poles power lines se aise jude hain ki kinhi do poles ke beech theek ek hi raasta hai. Pole `1` ko chhodkar har pole `i` se pole `parent[i]` tak `length[i]` metre ki line hai.

Har shaam board un poles ki list bhejta hai jinke transformers overload hain. **List ke har pole ko usi list ke sabse paas wale doosre pole tak apni alag backup cable milti hai.** Cable lines ke saath bichhayi jaati hai. Do backup cables ek hi line par ja sakti hain, aur har ek poori gini jaati hai, chahe do poles ek doosre ko hi chunein.

**Har list ke liye batao ki kul kitne metre backup cable lagegi.** Saari lists ek doosre se alag hain.

Function `backupCable(n, parent, length, lists)` likho (Python aur C me: `backup_cable`) jo har list ke liye ek total lautaye.
