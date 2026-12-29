Cycle stands wali company ka 7 mein se step 2. Uske vakeel ke paas ek master list hai: sheher ne jo stand approve kiya, uska ek record, permit number aur place ke saath. Stand ka number wahan kisi ne kabhi likha hi nahi. Isliye step 1 ki sheet ko master list se match karna hai, aur galat match Meenal se poochhne se bura hai.

**`match_stands(stands, master)` likho.** `stands` wahi `stands` hai jo `read_export` ne banaya. `master` ek list hai: `{"id", "place", "permit", "allowed"}`; `allowed` yaani permit kitni cycles ki ijaazat deta hai.

Starter mein do functions ready hain: step 1 ka `read_export`, jise program tumhare liye pehle hi call kar chuka hai, aur `words(text)`, place ke kaam ke words ka set: `words("near Law Clg.")` hai `{"law", "college"}`.

Do passes mein match karo:

1. **Permit se**: stand aur record tab fit hote hain jab dono ka permit same ho **aur** dono ke place mein kam se kam ek word common ho. Permit number haath se type hote hain, aur ek galat digit kisi aur ka permit ho sakta hai.
2. **Place se**, sirf un stands aur records ke liye jo pass 1 se bache: ye tab fit hote hain jab dono places ka `words` same set ho, aur khaali na ho. Yahan permit maayne nahi rakhta.

Har pass mein pehle saare fit dhoondho. Phir pair sirf wahan banao jahan stand theek ek record se fit ho **aur** wo record bhi is pass mein theek ek stand se fit ho.

Ek dict return karo:

- `pairs`: stand se record ki `id` tak.
- `ask`: bina pair wale har stand ke liye zyada se zyada 3 `id` ki list, jinmein se Meenal chunegi. Bina pair ke wo records lo jinka permit stand jaisa ho ya jinke place mein koi word common ho. Same permit wale pehle, phir jinke zyada words common hon, phir chhoti `id`.
- `unseen`: bina pair wale saare records ki `id`.
