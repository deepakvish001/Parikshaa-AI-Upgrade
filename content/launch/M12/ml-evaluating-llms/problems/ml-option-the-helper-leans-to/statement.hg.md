Har option ke tokens ki **log-probability** se model ka multiple-choice jawab chuno, total se aur average se.

Har option ko sawaal ke baad rakhkar, option ke har token ki wo log-probability padhte hain jo model ne di. Mumkin option ki values 0 ke paas hoti hain; na-mumkin ki badi negative.

Table **padded** hai: `logp` ki shape `(q, k, m)` hai, aur sawaal `i` ke option `o` ki `m` me se sirf pehli `lengths[i, o]` values asli hain. Baaki kachra hai, koi bhi number ho sakta hai. `lengths[i, o]` 0 ho to us sawaal me option `o` nahi, aur wo kabhi chuna nahi ja sakta. Har sawaal me kam se kam ek option hai.

$n$ asli tokens aur log-probabilities $\ell_1, \dots, \ell_n$ wale option ko do scores milte hain:

$$\text{total} = \sum_{j=1}^{n} \ell_j \qquad \text{average} = \frac{1}{n} \sum_{j=1}^{n} \ell_j$$

Total poore option ki log-probability hai, to har extra token use neeche kheenchta hai. Average length ka asar hata deta hai.

**`pick_options(logp, lengths, right)` likho.** `right[i]` sawaal `i` ke sahi option ka number hai; options 0 se numbered. Chaar cheezein return karo: total se picks, average se picks (`q` length ke do integer arrays), aur har tareeke me sahi picks ka hissa. Pick **sabse bade** score wala option hai; kai barabar hon to sabse chhota number. Inputs ko mat badalna.

Har log-probability 0.25 ka multiple hai, isliye pehle tokens jodo aur ant me ek hi baar bhaag do to barabar scores bilkul barabar rehte hain.
