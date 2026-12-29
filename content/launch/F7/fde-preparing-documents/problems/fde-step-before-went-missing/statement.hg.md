Manual ke repair jobs ko `size` steps ke aise parts mein kaato jinme overlap ho.

Mechanics ki chat pump manual ke ek part se jawab deti hai. Jo part mila wo "Open the cover" se shuru hota tha. Usse pehle ka step, "Close the valve on the pressure side", doosre part mein tha, aur mechanic ghutnon tak bheeg gaya.

**`cut_jobs(jobs, size, overlap)` likho.** Har job ek dict hai jisme `job` uska naam hai, aur `steps` texts ki list.

1. Ek part mein **sirf ek job** ke steps hote hain.
2. Job ka pehla part step 1 se shuru hota hai. Har part mein `size` steps hote hain; sirf job ke aakhri part mein kam ho sakte hain.
3. Job ka har agla part pichhle part ke aakhri `overlap` steps se shuru hota hai.
4. Jaise hi kisi part mein job ka aakhri step aata hai, job poora hai. Isliye kisi part mein sirf pichhle part wale steps nahi hote.

**Saare parts ki list return karo, manual ke kram mein.** Part ek dict hai:

- `job`: uske job ka naam;
- `from`: us job mein uske pehle step ka number, 1 se gin kar;
- `steps`: uske steps, kram se.
