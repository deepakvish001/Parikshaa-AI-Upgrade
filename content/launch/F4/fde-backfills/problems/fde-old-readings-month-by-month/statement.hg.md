**`cut(first, last, days)` likho**: `first` se `last` tak ke period ko, dono din shaamil, aisi requests mein kaato jo archive maan leta hai.

Ek bijli board ki officer ko ek din **se** doosre din **tak** ki purani meter readings naye system mein chahiye, dono din shaamil. Archive ek baar mein itna nahi deta.

Request `[from, to]` hai:

- `from` shaamil hai aur `to` **nahi**, yaani `["2025-04-03", "2025-04-05"]` 3 aur 4 April laata hai.
- Usmein zyada se zyada `days` din hote hain.
- Uske saare din ek hi mahine ke hote hain.

Sab requests milkar period ka har din laati hain, aur koi din do baar nahi. `first` se shuru karo, aur har request utni lambi banao jitni ye niyam aur period allow karein. Agli wahin se shuru hoti hai jahan pichhli khatam hui.

**Requests ki list return karo**, sabse purani pehle. `last`, `first` se pehle ho to khaali list return karo. Dates `"2025-04-03"` jaise text hain, input aur output dono mein.
