"Meri beti class 9 mein hai, use kya mil sakta hai?" Screen par paanch circulars hain. Paanchon wahi cycle wala order hain, jise paanch district offices ne do words badal kar phir bheja. Hostel, scholarship aur free kitabein jagah 6 se 9 par hain, aur caller ko unka pata hi nahi chalta.

`hits` search ka result hai, sabse achha pehle: dicts jinme `id`, `scheme` aur `text` hain. Tum unme se zyada se zyada `k` **dikhane** ke liye chunte ho.

- Do hits **copies** hain jab dono mein common alag words, dono ke milakar saare alag words ke kam se kam `same` percent hon. 3 common aur kul 6 words ho to theek 50 percent hai.
- `per` batata hai ki pehle round mein ek scheme ke kitne hits dikh sakte hain.

**`varied(hits, k, per, same)` likho.**

**Round 1.** Hits ko kram se lo. Har ek ke liye:

1. Agar wo kisi pehle se dikhaye hue hit ki copy hai, scheme koi bhi ho, to wo kabhi nahi dikhta. Uski ID us dikhaye hue hit ki `also` list mein judti hai; aise kai hon to usme jo **sabse pehle** dikhaya gaya.
2. Warna, agar uski scheme ke `per` hits pehle se dikh rahe hain, to wo **intezaar** karta hai.
3. Warna wo dikhaya jaata hai.

**Round 2**, sirf tab jab saare hits ke baad `k` se kam dikhe hon. Intezaar wale hits ko kram se lo. Har ek ke liye step 1 phir lagta hai, ab tak dikhaye gaye sab ke saath; warna wo dikhaya jaata hai, scheme koi bhi ho.

Dono rounds mein `k` hits dikhte hi **turant ruko**; baad ke hits dekhe hi nahi jaate.

`id` aur `also` wale dicts ki list return karo, dikhaye jaane ke kram mein. Starter mein `words(text)` diya hai: words chhote letters mein, aas paas ke nishaan hata kar. Function ke aas paas ka program cases padhta hai aur tumhari list print karta hai.
