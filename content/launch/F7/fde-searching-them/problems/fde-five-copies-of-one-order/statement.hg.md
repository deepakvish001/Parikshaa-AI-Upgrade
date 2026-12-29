Dikhane ke liye zyada se zyada `k` search hits chuno, bina copies ke, aur aise ki ek hi scheme screen na bhar de.

"Meri beti class 9 mein hai, use kya mil sakta hai?" Helpline ki screen par wahi cycle wala order paanch baar hai, paanch districts ne do words badal kar bheja. Hostel aur scholarship, jagah 6 se 9 par, kisi ko nahi dikhte.

**`varied(hits, k, per, same)` likho.**

- `hits` search ka result hai, sabse achha pehle: dicts jinme `id`, `scheme` aur `text` hain.
- `per` batata hai ki pehle round mein ek scheme ke kitne hits **dikh** sakte hain.
- Do hits **copies** hain jab dono mein common alag words, dono ke milakar saare alag words ke kam se kam `same` percent hon. 3 common aur kul 6 words ho to theek 50 percent hai.

**Round 1.** Hits ko kram se lo. Har ek ke liye:

1. Agar wo kisi dikhaye hue hit ki copy hai, scheme koi bhi ho, to wo kabhi nahi dikhta. Uski ID us hit ki `also` list mein jaati hai; aise kai hon to **sabse pehle** dikhaye gaye ki.
2. Warna, agar uski scheme ke `per` hits pehle se dikh rahe hain, to wo **intezaar** karta hai.
3. Warna wo dikhaya jaata hai.

**Round 2**, sirf tab jab `k` se kam dikhe hon. Intezaar wale hits ko kram se lo. Step 1 phir lagta hai, ab tak dikhaye gaye sab ke saath; warna hit dikhaya jaata hai, scheme koi bhi ho.

Dono rounds mein `k` hits dikhte hi **turant ruko**; baad ke hits dekhe hi nahi jaate.

**`id` aur `also` wale dicts ki list return karo, dikhaye jaane ke kram mein.** Starter ka `words(text)` words chhote letters mein deta hai, aas paas ke nishaan hata kar.
