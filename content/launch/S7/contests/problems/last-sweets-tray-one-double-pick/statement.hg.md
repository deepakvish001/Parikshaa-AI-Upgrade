Hostel ki daawat ke baad ek lambi tray par `n` mithaiyan ek line me bachi hain. Mithai `i` ka taste score `v[i]` hai. Score negative bhi ho sakta hai: wo mithai kharab ho gayi hai, phir bhi kisi ko leni padegi.

Meera aur Kabir baari baari lete hain, **pehle Meera**, jab tak tray khaali na ho jaaye. Apni baari par tum inme se ek kaam karte ho:

- left end ya right end se **ek** mithai lo;
- **poore game me ek baar**, ek hi end se **do** mithaiyan saath lo (do sabse left wali ya do sabse right wali).

Dono players ka apna ek double pick hai, aur use lagana zaroori nahi. Poori tray dono ko dikhti hai.

Player ka total uski li hui mithaiyon ke scores ka sum hai. Har player apne total minus saamne wale ke total ko zyada se zyada banane ke liye khelta hai.

**Jab dono best khelein, tab Meera ka total minus Kabir ka total batao.**

Function `bestLead(v)` likho (Python aur C me: `best_lead`) jo ye number lautaye.
