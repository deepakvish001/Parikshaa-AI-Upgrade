Circulars mein aise search karo ki ek hi matlab wale phrases ek hi cheez gine jaayein.

Clerks *BPL card* ya *yellow card* likhte hain, circulars mein "below poverty line card" hai, aur search ko kuch nahi milta. Isliye clerks ne `groups` likh kar diya: har group ek hi matlab wale phrases ki list hai. **Phrase** ek ya zyada lagataar words hai, aur koi phrase do groups mein nahi hai.

**`search(circulars, groups, skip, question, k)` likho.** Har circular mein `id`, `date` aur `text` hain.

Pehle question ko dhoondhne wali **cheezon** mein badlo, left se right. Har jagah:

- agar `groups` ke phrases yahan se shuru hote hain, to **sabse lamba** lo. Cheez uska **poora group** hai. Phrase ke baad se aage badho;
- warna cheez yahi ek word hai, jab tak ye `skip` mein na ho (`the` aur `for` jaise words).

Circular ke paas wo cheez hai agar uske text mein wo word, ya group ka **koi bhi** phrase, poore aur lagataar words mein ho. Uska score us mein milne wali **alag** cheezon ki ginti hai: `bpl` aur `below poverty line` milkar ek hi hain.

**0 se bade score wale `k` sabse achhe circulars ke `[id, score]` return karo:** sabse bada score pehle; score barabar ho to **nayi** date pehle; date bhi barabar ho to chhoti `id` pehle.

Starter ka `words(text)` words chhote letters mein deta hai, aas paas ke nishaan hata kar. Phrases aur `skip` pehle se chhote letters mein hain.
