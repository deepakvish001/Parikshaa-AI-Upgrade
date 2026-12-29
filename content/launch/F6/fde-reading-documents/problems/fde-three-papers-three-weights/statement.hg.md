Shipment ke kaagaz alag alag baat kahein to har field ka faisla karo, majority se nahi, kaagazon ke rank se.

Ek container ke liye customs broker ke invoice aur bill of lading mein net 4820 kg tha, packing list mein 4280, aur program ne majority ko jeetne diya. Par port packing list se wazan dekhta hai.

**`settle(papers, ranks)` likho.** Paper ek dict hai jisme `kind`, `revision`, `text` aur `readers` hain. Har paper do models ne padha hai. `readers` mein har ek ke liye field se value ka dict hai; na mila field hai hi nahi ya `None` hai. `ranks` har field ke liye wo kinds deta hai jo uske liye maane jaate hain, sabse zaroori pehle.

**Kaunse papers.** Har kind ka sirf **sabse bade** `revision` wala paper gina jaata hai. Purane radd hain, us field ke liye bhi jiske baare mein naya kuch nahi kehta.

**Paper kya kehta hai.** Value tabhi gini jaati hai jab uske shabd paper ke `text` mein ek ke baad ek, poore shabdon ki tarah khade hon: `820` `net 4820 kg` mein nahi hai. Ek field ke liye paper

- **chup** hai agar koi value nahi gini jaati;
- value **kehta** hai agar dono readers ki values gini jaati hain aur ek hi hain, ya sirf ek reader ki value gini jaati hai;
- **torn** hai agar do alag values gini jaati hain.

**Kaun jeetta hai.** Field ke rank ke kinds kram se dekho. Pehla paper jo chup nahi hai wahi faisla karta hai. Wo torn ho to uski jagah koi aur faisla nahi kar sakta.

Ek dict **return karo** jisme `ranks` ke har field ke liye `{"value", "from", "against"}` ho:

- `value`: faisla karne wala paper jo kehta hai, ya `None` agar wo torn hai ya aisa paper hai hi nahi;
- `from`: faisla karne wale paper ka kind, torn ho tab bhi, ya `None`;
- `against`: rank mein uske neeche ke wo kinds jo alag value kehte hain ya torn hain, rank ke kram mein. Faisla karne wala paper torn ho to ye list khaali hai.
