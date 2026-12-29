## Samasya

**Click, booking, trial aur joining me log gino, events nahi, jabki har step dohraya ya wapas liya ja sakta hai.**

## Samasya samjho

140 `'BOOK'` rows ki ginti hai. 60 logon ki ginti hai. Paisa dene me dono tab tak kaam ke nahi jab tak 3 baatein tay na hon: insaan kiska hai, visit kis booking par khadi hai, aur joining kiski hai.

5 me se har rule ek asli jhagde ka jawab hai. Rule 2 na ho to purane members jo bas reel dekhne ke liye click karte hain, agency ki kaamyabi ban jaate hain.

> **Note:** Aise rules 1 banaye hue insaan ke saath zor se padho, jaise "usne Sunday ko cancel kiya aur Monday ko phir bhi aa gayi". Agar 2 pakshon ke jawab alag hain to rule abhi poora nahi hua.

## Hal tak pahuncho

**Kyun ye example?** Sample 2 ke insaan 80 ka click, booking, visit aur joining sab ek ke baad ek hai. Jo query sirf steps dekhti hai woh 1 joining ginti hai. Par booking cancel ho chuki thi, isliye visit kisi cheez par khadi nahi hai.

Steps:

1. `ROW_NUMBER` se pehla click lo.
2. Baad ke events rakho aur number do. Same time wale ties yahin ek baar me suljh jaate hain.
3. 2 running values saath le chalo: aakhri `'BOOK'` aur aakhri `'CANCEL'` ki position.
4. Sabse pehla `'CAME'` jahan booking zyada nayi hai, woh insaan ki visit hai.
5. Uske baad, 30 din ke andar `'JOIN'` dhoondho.
6. Ab har insaan ki 1 row hai: `campaigns` se join karke jod lo.

Rule 5 ke liye sabse pehli sahi visit kaafi kyun hai? Jo kisi baad wali visit ke baad hai woh pehli ke baad bhi hai.

## Code likho

Limit poori date aur time hai. Sirf date rakhoge to poora aakhri din kho jaayega.

[[code-tabs]]

## Jaancho aur seekho

Same minute, visit se pehle ki joining, aur theek 30 din test karo. **Time complexity:** `E` events ke liye `O(E log E)`, har insaan ke andar sort karne se.
