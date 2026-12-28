Jaya Nashik mein do darwazon wala ek hostel chalati hai. Har darwaze par ek sensor hai: darwaza khula ho to 1, band ho to 0. Har shaam wo dono sensors aur ye likhti hai ki guard ki sach mein zaroorat thi ya nahi. Ab wo chahti hai ki uski jagah ek **step neuron** faisla kare:

$$z = w_1 \cdot x_1 + w_2 \cdot x_2 + b$$

Yahan $x_1$ aur $x_2$ dono sensors hain, $w_1$ aur $w_2$ weights hain aur $b$ bias hai. $z \ge 0$ ho to neuron 1 (guard ko bulao) kehta hai, warna 0. Weights aur bias **koi bhi** real number ho sakte hain.

Do sensors ke chaar patterns hote hain. Wo hamesha is order mein aate hain: `00`, `01`, `10`, `11`, jahan $x_1$ pehle hai. Har pattern ke liye tumhe pata hai ki kitne din guard chahiye tha (`yes`) aur kitne din nahi (`no`). Jawab 1 us pattern ke `no` dinon par galat hai, jawab 0 uske `yes` dinon par.

**`fewest_wrong(yes, no)` likho.** Dono 4 lambai ke integer arrays hain. Akela ek step neuron kam se kam kitne din galat ho sakta hai, ye return karo, aur us neuron ke chaar jawab bhi (0 ya 1, usi order mein). Agar kai jawab-set barabar achhe hon, to wo return karo jo chaar digits ko ek number ki tarah padhne par pehle aata hai, yaani `0 0 1 1` pehle hai `0 1 0 0` se.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
