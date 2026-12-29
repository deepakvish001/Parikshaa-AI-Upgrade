Sheet ke har stand ko sheher ki permit list ke uske record se match karo, aur jo saaf nahi unki list insaan ke liye banao. **`match_stands(stands, master)` likho.**

Ye 7 me se step 2 hai. Company ke vakeel ke paas master list hai, har approved stand ka ek record, par stand ka number usme nahi. Galat match Meenal se poochhne se bura hai.

- `stands`: wahi `stands` jo `read_export` ne banaya.
- `master`: `{"id", "place", "permit", "allowed"}` ki list; `allowed` yaani permit kitni cycles ki ijaazat deta hai.

Starter me step 1 ka `read_export` hai, jise program pehle hi call kar chuka hai, aur `words(text)`, place ke kaam ke words ka set: `words("near Law Clg.")` hai `{"law", "college"}`.

**Do passes me match karo**

1. **Permit se**: stand aur record tab fit hote hain jab dono ka permit same ho **aur** dono ke place me kam se kam ek word common ho. Permit number haath se type hote hain, aur ek galat digit kisi aur ka permit ho sakta hai.
2. **Place se**, sirf un stands aur records ke liye jo pass 1 se bache: ye tab fit hote hain jab dono places ka `words` same set ho, aur khaali na ho. Yahan permit maayne nahi rakhta.

Har pass me pehle saare fit dhoondho. Phir pair sirf wahan banao jahan stand theek ek record se fit ho **aur** wo record bhi is pass me theek ek stand se fit ho.

**Ek dict return karo**

- `pairs`: stand se record ki `id` tak.
- `ask`: bina pair wale har stand ke liye zyada se zyada 3 `id` ki list, jinme se Meenal chunegi. Bina pair ke wo records lo jinka permit stand jaisa ho ya jinke place me koi word common ho. Same permit wale pehle, phir jinke zyada words common hon, phir chhoti `id`.
- `unseen`: bina pair wale saare records ki `id`.
