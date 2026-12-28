Ek cab app apne chat helper ka multiple-choice test leti hai. Helper ko koi letter nahi likhna padta. Hum har option ko sawaal ke baad rakhte hain aur option ke har token ki wo **log-probability** padhte hain jo helper ne di. Jo option helper ko sambhav lagta hai uski values 0 ke paas hoti hain; jo nahi lagta uski values badi negative hoti hain.

Options mein tokens ki ginti alag alag hai, isliye table **padded** hai: `logp` ka shape `(q, k, m)` hai, aur sawaal `i` ke option `o` ki `m` values mein se sirf pehli `lengths[i, o]` asli hain. Baaki kachra hain aur koi bhi number ho sakti hain. Agar `lengths[i, o]` 0 hai, to us sawaal mein option `o` hai hi nahi, aur wo kabhi nahi chuna ja sakta. Har sawaal mein kam se kam ek option hai.

$n$ asli tokens aur log-probabilities $\ell_1, \dots, \ell_n$ ho to option ko do scores milte hain:

$$\text{total} = \sum_{j=1}^{n} \ell_j \qquad \text{average} = \frac{1}{n} \sum_{j=1}^{n} \ell_j$$

Total poore option ki log-probability hai, isliye har naya token use neeche kheenchta hai. Average lambai ka asar hata deta hai.

**`pick_options(logp, lengths, right)` likho.** `right[i]` sawaal `i` ke sahi option ka number hai; options ki ginti 0 se shuru hoti hai. Chaar cheezein return karo: total se chune options, average se chune options (length `q` ke do integer arrays), aur dono tareekon mein sahi picks ka hissa. Pick wo option hai jiska score **sabse bada** ho; kai barabar hon to sabse chhote number wala. Inputs ko mat badalna.

Har log-probability 0.25 ka multiple hai, isliye barabar scores bilkul barabar hote hain, agar pehle tokens jodo aur sirf ek baar, ant mein, divide karo.
