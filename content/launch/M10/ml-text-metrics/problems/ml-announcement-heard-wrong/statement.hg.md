Ek phone app shor wale station par sune hue announcements likhta hai. Hamare paas kai announcements ka sahi sentence (**reference**) aur phone ka likha sentence (**heard**) hai, aur hamein poore set ke liye ek number chahiye.

Do lists ke beech ki **edit distance** un steps ki sabse kam ginti hai jinse ek list doosri ban jaaye. Ek step mein ek item jodte hain, ek item hataate hain, ya ek item ko doosre mein badalte hain; har step ki cost 1 hai. Maan lo $W_i$ reference $i$ ke **words** aur heard sentence $i$ ke words ki edit distance hai, aur $N_i$ reference $i$ ke words ki ginti. Poore set ka word error rate hai

$$\text{WER} = \frac{\sum_i W_i}{\sum_i N_i}$$

Yaani pehle saari galtiyan jodi jaati hain aur ek hi baar saare reference words se divide hoti hain. Ye alag alag sentences ke rates ka mean **nahi** hai.

Character error rate, **CER**, bilkul wahi cheez hai, bas words ki jagah har sentence ke **characters** hain. Do words ke beech ka ek space bhi ek character hai.

Sentence khaali ho sakta hai: usmein 0 words aur 0 characters hain. Agar neeche ki kul lambai 0 ho, to galti na hone par rate `0.0` hai aur koi bhi galti hone par `1.0`.

**`error_rates(refs, heard)` likho.** Dono barabar lambai ki strings ki lists hain; words ek ek space se jude hain aur khaali sentence `""` hai. WER aur CER return karo.
