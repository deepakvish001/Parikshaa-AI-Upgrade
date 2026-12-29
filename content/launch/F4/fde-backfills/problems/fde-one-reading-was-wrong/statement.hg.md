Ek sub-division ki reports meter readings se banti hain. Meter reader ko kuch galat readings mili hain, aur teen saal ki reports dobara banane mein do raatein lagti hain. Assistant engineer poochhte hain: "Galat to sirf ye ek reading thi. Sach mein kaunse din dobara chalane hain?"

Reading matlab din ke ant mein meter par likha number. Meters kuch kuch dinon par padhe jaate hain, isliye ek din ka **use** do readings se banta hai: us din se **pehle** ki aakhri, aur us din **ya uske baad** ki pehli. Dono ke beech ki units beech ke dinon mein baant di jaati hain. Do mein se ek na ho to us din ka use abhi hai hi nahi.

- Kisi din ka use dobara chalna hai agar corrections ke baad uski do readings pehle jaisi nahi rehtin: doosra din, doosra number, ya koi ab hai jo pehle nahi thi, ya iska ulta. (Ye tab bhi ginta hai jab baanti hui units barabar nikle.) Jis din ka use pehle bhi nahi tha aur baad mein bhi nahi hai, use nahi chalana.
- Kisi din ki **report** saare meters ka pichhle `window` dinon ka use jodti hai, wo din shaamil. Wo dobara chalni hai agar un dinon mein kisi bhi meter ka use dobara chalna hai. Reports din `last` tak hain, uske baad ki nahi.

**`run_again(readings, corrections, window, last)` likho.** `readings` meter se ek dict tak jaata hai, din se `kwh` tak. Correction mein `meter`, `day` aur `kwh` hai, us din ka sahi number; ho sakta hai us din ki reading thi hi nahi. Agar `kwh` `None` hai, to us din reading kabhi hui hi nahi, aur use hatna hai. Saari corrections ek saath hoti hain.

Ek dict return karo:

- `"use"`: aise din wale har meter se uski `[from, to]` ki list tak, dono din shaamil;
- `"report"`: reports ke `[from, to]` ki list, saare meters milakar.

Har list dinon ke kram mein hai, aur jo ranges ek doosre par chadhti hain ya bina gap ke ek ke baad ek aati hain wo ek mein jud jaati hain. Jin meters mein kuch dobara nahi chalna unhe chhod do.
