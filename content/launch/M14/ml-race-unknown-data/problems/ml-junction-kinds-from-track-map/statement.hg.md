Ek purane railway map mein `n` junctions hain aur unke beech `m` tracks. Har junction `k` types mein se ek ka tha, `0` se `k - 1` (goods yard, workshop, depot waghera), par register jal gaya hai aur sirf kuch types padhe jaa sakte hain. **Baaki har junction ka type batao.** Map ke siva kuch nahi diya hai; tareeka tum khud banaoge.

Railway historian ye jaanta hai:

- Har type ke junctions lagbhag barabar the, aur types ek doosre ke liye bane the. Kisi junction se **zyadatar tracks ek khaas type tak jaate hain**. Kuch types ke liye ye doosra type hai (yards workshops se jude the), kuch ke liye apna hi type.
- Kaunsa type kiske saath hai, ye har map mein badalta hai, aur kisi ne likha nahi. Agar type `a` ke zyadatar tracks `b` tak jaate hain, to `b` ke zyadatar tracks `a` tak jaate hain.
- Zyada se zyada ek chauthaai tracks bina kisi plan ke bichhe the, kinhi bhi do junctions ke beech.
- Har type ke barabar, thode se junctions abhi bhi padhe jaa sakte hain. Bade maps par zyadatar junctions ka **koi padha jaane wala neighbour nahi, ya sirf ek** hai.
- Pehle wala program har junction ko uske neighbours ka sabse aam type deta tha. Kai maps par wo tukke se bhi bura raha.

Score ek test file ke saare cases ke un saare junctions par nikalta hai jo padhe nahi jaate:

$$\text{score} = \frac{\#\{\text{unreadable junctions with the right kind}\}}{\#\{\text{unreadable junctions}\}}$$

Jawab tab pass hota hai jab $\text{score} \ge 0.82$.

**`junction_kinds(kinds, tracks, k)` likho.** `kinds` mein `n` whole numbers hain, aur jahan type padha nahi jaata wahan `-1`. `tracks` shape `(m, 2)` ka array hai, har track ke do sire; junctions ki ginti 0 se hai. 0 se `k - 1` tak ke `n` whole numbers return karo; sirf na padhe jaane wale junctions ke numbers kaam aate hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur tumhare jawab print karta hai.
