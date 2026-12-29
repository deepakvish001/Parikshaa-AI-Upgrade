Block office mein koi "below poverty line card" nahi bolta. Wo *BPL card* likhte hain, ya *yellow card*, aur "last kist" matlab final instalment. Circulars mein lambe words hain, isliye clerks ke sawaalon par kuch nahi milta. Pehle din tumne clerks se likhwaya ki kaunse phrases ka matlab ek hai. Wahi list `groups` hai.

**Phrase** ek word hai ya lagataar kai words. Har group un phrases ki list hai jinka matlab ek hai. Koi phrase do groups mein nahi hai.

**`search(circulars, groups, skip, question, k)` likho.** Pehle question ko dhoondhne wali **cheezon** mein badlo. Uske words left se right padho. Har jagah:

- agar `groups` ke ek ya zyada phrases yahan se shuru hote hain, to unme se **sabse lamba** lo. Cheez uska **poora group** hai. Phrase ke baad se aage badho;
- warna cheez yahi ek word hai, jab tak ye word `skip` mein na ho (`the` aur `for` jaise words). Agle word par jao.

Har circular mein `id`, `date` aur `text` hain. Uske paas wo cheez hai agar uske text mein wo word, ya group ka **koi bhi** phrase, poore aur lagataar words mein ho. Uska score us mein milne wali **alag** cheezon ki ginti hai: jo circular `bpl` aur `below poverty line` dono kehta hai, uske paas phir bhi ek hi cheez hai.

0 se bade score wale `k` sabse achhe circulars ke `[id, score]` return karo: sabse bada score pehle; score barabar ho to **nayi** date pehle; date bhi barabar ho to chhoti `id` pehle.

Starter mein `words(text)` diya hai: words chhote letters mein, aas paas ke nishaan hata kar. Phrases aur `skip` pehle se chhote letters mein hain. Function ke aas paas ka program tumhari list print karta hai.
