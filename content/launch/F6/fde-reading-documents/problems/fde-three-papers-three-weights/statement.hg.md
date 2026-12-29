Ek container ke liye customs broker ke paas invoice tha jisme net 4820 kg likha hai, packing list jisme 4280, aur bill of lading jisme 4820. Program ne majority ko jeetne diya. Port packing list se wazan dekhta hai, aur container wahan nau din khada raha. Isliye broker ne likh diya ki kis field ke liye kaunsa kaagaz maana jaayega.

**`settle(papers, ranks)` likho.** Paper ek dict hai jisme `kind`, `revision`, `text` aur `readers` hain. Har paper do models ne padha hai, aur `readers` mein hai ki har ek ko kya mila: field se value ka dict, jisme na mila field hai hi nahi ya `None` hai. `ranks` har field ke liye wo kinds deta hai jo uske liye maane jaate hain, sabse zaroori pehle.

**Kaunse papers.** Supplier kaagaz dobara bhej sakta hai. Har kind ka sirf **sabse bade** `revision` wala paper gina jaata hai. Purane radd hain, us field ke liye bhi jiske baare mein naya kuch nahi kehta.

**Paper kya kehta hai.** Reader kabhi kabhi value bana deta hai. Value tabhi gini jaati hai jab uske shabd paper ke `text` mein ek ke baad ek, poore shabdon ki tarah khade hon: `820` `net 4820 kg` mein nahi hai. Tab ek field ke liye paper

- **chup** hai agar koi value nahi gini jaati,
- value **kehta** hai agar dono readers ki values gini jaati hain aur ek hi hain, ya sirf ek reader ki value gini jaati hai,
- **torn** hai agar do alag values gini jaati hain.

**Kaun jeetta hai.** Field ke rank ke kinds kram se dekho. Pehla paper jo chup nahi hai wahi faisla karta hai, chahe kitne hi doosre kuch aur kahein. Agar wo torn hai to uski jagah koi aur faisla nahi kar sakta: insaan ko dekhna hoga.

Aisa dict return karo jisme `ranks` ke har field ke liye `{"value", "from", "against"}` ho:

- `value`: faisla karne wala paper jo kehta hai, ya `None` agar wo torn hai ya koi faisla karne wala paper hai hi nahi;
- `from`: faisla karne wale paper ka kind, torn ho tab bhi, ya `None`;
- `against`: rank mein uske neeche ke wo kinds jo alag value kehte hain ya torn hain, rank ke kram mein. Faisla karne wala paper torn ho to ye list khaali hai.
