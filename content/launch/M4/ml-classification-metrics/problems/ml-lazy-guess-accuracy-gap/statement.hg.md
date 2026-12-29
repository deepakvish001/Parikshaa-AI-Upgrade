Model kehta hai ki 100 me se 97 baar sahi hai, par lagbhag saare transfers sahi hain. Uski accuracy ko hamesha sabse aam kind bolne se aur balanced accuracy se compare karo.

Har transfer ka ek **kind** hai (poora number; maan lo 0 sahi, 1 chori ka card, 2 nakli dukaan).

- **Accuracy:** un transfers ka share jahan guess aur truth barabar.
- **Lazy accuracy:** wahi, us guard ke liye jo hamesha `truth` me sabse aam kind bolta hai; tie par **sabse chhota** number.
- **Balanced accuracy:** hit rates ka seedha mean

$$h_k = \frac{\text{transfers of kind } k \text{ that were guessed as } k}{\text{transfers whose truth is } k}$$

un kinds par jo `truth` me hain. Sirf `guess` me aane wala kind chhoda jaata hai.

**`lazy_gap(truth, guess)` likho.** Dono same lambai ke 1-D poore numbers ke arrays.

**Chaar cheezein return karo: accuracy, lazy guard ka kind, lazy accuracy, balanced accuracy.** Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
