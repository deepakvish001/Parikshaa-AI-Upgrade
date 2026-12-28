Machine kiraye par lene se pehle ek team apne network ki har layer ki order sheet bharti hai: output kitna bada hai aur layer ko kitne numbers seekhne hain. Iske liye image nahi chahiye, bas chhota sa hisaab.

Ek layer $H \times W$ size ki `c_in` tables (channels) padhti hai aur `c_out` tables likhti hai. Wo $k_h \times k_w$ weights ka kernel image par sarkati hai, in settings ke saath. Har setting pehle rows ke liye aur phir columns ke liye di jaati hai:

- **pad** $p$: image ke **dono** taraf itni khaali rows ya columns jodi jaati hain;
- **stride** $s$: kernel ek baar mein itni jagah aage badhta hai;
- **dilation** $d$: paas paas ke weights $d$ jagah door hote hain, isliye $d = 1$ normal kernel hai aur $k$ weights $d(k - 1) + 1$ jagahon tak pahunchte hain.

Kernel padded image ki pehli row aur column se shuru hota hai aur use padded image ke andar hi rehna hai. Ant mein jo rows bach jaayein, wo kaam nahi aatin.

Channels ko `groups` barabar groups mein baanta jaata hai. Output ka ek channel sirf apne group ke input channels padhta hai, aur unme se har ek ke liye uske apne $k_h \times k_w$ weights hote hain. `bias` 1 ho to har output channel ka apna ek extra number bhi hota hai.

**`layer_sheet(c_in, c_out, size, kernel, stride, pad, dilation, groups, bias)` likho.** Arguments `size`, `kernel`, `stride`, `pad` aur `dilation` jode hain (rows, columns). `(out_h, out_w, params)` return karo: output ki height aur width, aur seekhe jaane wale saare numbers ki ginti. Layer namumkin ho to `None` return karo: jab `groups` se `c_in` aur `c_out` dono poore na bantein, ya jab do mein se kisi ek disha mein kernel ek baar bhi na aaye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
