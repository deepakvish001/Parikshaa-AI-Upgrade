Zyaadatar constructions kuch tukdon ko jodkar banti hain. Har tukde ko achhe se jaano: wo tumhe kya deta hai aur kab tootta hai. Tab kai problems 2 minute lete hain. **Hal kiya udaharan 3** har tukda n = 8 ke liye print karta hai aur 2 se 500 tak ke har n ke liye check karta hai.

| tukda | n = 8 ke liye | kya deta hai | kab tootta hai |
|---|---|---|---|
| alternating | 0 1 0 1 0 1 0 1 | koi 2 bagal wale barabar nahi | jab 2 counts me 1 se zyaada farak ho |
| reverse | 8 7 6 5 4 3 2 1 | har bagal wala girta hai; sabse zyaada inversions | jab kam drops chahiye: ek prefix sorted rakho |
| 1..n shift | 2 3 4 5 6 7 8 1 | koi number apni jagah par nahi | n = 1 |
| zig-zag | 1 3 2 5 4 7 6 8 | a1 < a2 > a3 < a4 ... | kabhi nahi: ye 1..n hai jisme pairs swap hue |
| i ko n + 1 − i ke saath pair karna | (1,8) (2,7) (3,6) (4,5) | n/2 pairs jinka sum same n + 1 hai | odd n: beech wale number ka koi saathi nahi |

Tukde kaise judte hain:

- **Sorted prefix, reversed tail.** 1, 2, ..., m, phir baaki girte order me. Tail tay karti hai ki kitne drops ya inversions hain, aur prefix shuruaat ko jitna ho sake chhota rakhta hai. Isi tarah tum sabse chhote jawab ke saath kisi cheez ka "theek k" paate ho. Ye is lesson ka hands-on task hai.
- **Odd aur even hisse.** 1 tarah ke saare pehle rakho aur doosri tarah ke uske baad, ya unhe baari-baari rakho. Sums aur differences ki kai properties sirf parity par depend karti hain.
- **Aakhri 1 ya 2 jagah haath se theek karo.** Kai tukde sirf even n ke liye chalte hain. Odd n ke liye, n − 1 ka jawab banao aur phir aakhri number haath se rakho. Pairing iska udaharan hai: odd n ke liye beech ka number (n + 1)/2 akela rehta hai, aur tumhe check karna hai ki problem ise allow karti hai ya nahi.
- **1 end se greedy.** Sabse badi value lo jo baaki ko hal hone laayak chhode, phir dohraao. Isi tarah tum theek sum ya theek count tak pahunchte ho.

Jab tum naya problem padho, 2 sawaal poochho: kaun sa tukda property muft me deta hai, aur haath se theek karne ko kya bachta hai? Har tukde ko ek chhote function ki tarah likho, jaise `zigzag(n)`, uske apne check ke saath, jaise `okZigzag(a)`. Tab har n ka check 1 loop hai, jaisa program me.

Dekho zig-zag kaise banta hai: 1..n se shuru karo aur positions 2 aur 3, 4 aur 5, aur aage swap karo. Har swap ek peak banata hai, aur uske baad ka hissa abhi bhi sorted hai. Dry run n = 7 ke liye ise kadam-kadam dikhata hai.
