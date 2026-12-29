Sahi sentences (**reference**) aur phone ke likhe sentences (**heard**) se poore announcements set ke liye ek word error rate aur ek character error rate nikaalo.

Do lists ka **edit distance** sabse kam steps hai jo ek ko doosri me badal de. Ek step ek item jodta, hatata, ya ek item ko doosre me badalta hai; har ek ka cost 1. $W_i$ reference $i$ aur heard sentence $i$ ke **shabdon** ka edit distance ho, aur $N_i$ reference $i$ ke shabdon ki ginti, to

$$\text{WER} = \frac{\sum_i W_i}{\sum_i N_i}$$

Yaani pehle saari galtiyan jodi jaati hain aur ek baar saare reference shabdon se bhaag. Ye single sentences ke rates ka mean **nahi** hai.

Character error rate, **CER**, wahi hai, bas har sentence ke shabdon ki jagah uske **characters**. Do shabdon ke beech ka ek space bhi character hai.

Sentence khaali ho sakta hai: usme 0 shabd aur 0 characters hain. Neeche wali kul length 0 ho, to rate `0.0` hai jab koi galti nahi aur `1.0` jab koi ho.

**`error_rates(refs, heard)` likho.** Dono same length ki strings ki lists hain; shabd single spaces se jude hain aur khaali sentence `""` hai. WER aur CER return karo.
