Ek pump company ne apne service manuals ek chat ke peeche rakhe hain, field ke mechanics ke liye. Chat manual ka ek part dhoondhti hai aur usi se jawab deti hai. Kal ek mechanic ne poocha ki pump ka cover kaise kholein. Jo part mila wo "Open the cover" se shuru hota tha. Usse pehle ka step, "Close the valve on the pressure side", pichhle part ke ant mein tha. Wo ghutnon tak bheeg gaya.

Isliye parts mein overlap chahiye. Manual repair jobs ki list hai, aur job steps ki list hai.

**`cut_jobs(jobs, size, overlap)` likho.** Har job ek dict hai jisme `job` uska naam hai, aur `steps` texts ki list. Saare parts ki list lautao, manual ke kram mein. Part ek dict hai:

- `job`: uske job ka naam;
- `from`: us job mein uske pehle step ka number, 1 se gin kar;
- `steps`: uske steps, kram se.

Niyam:

1. Ek part mein **sirf ek job** ke steps hote hain.
2. Job ka pehla part step 1 se shuru hota hai. Har part mein `size` steps hote hain, sirf job ke aakhri part mein kam ho sakte hain.
3. Job ka har agla part pichhle part ke aakhri `overlap` steps se shuru hota hai.
4. Jaise hi kisi part mein job ka aakhri step aa jaata hai, wo job poora hai. Isliye koi part sirf un steps ka nahi hota jo pichhle part mein pehle se hain.
