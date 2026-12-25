Registan ke ek kile ki gol deewar par `n` signal fires jal rahi hain. Fire `i` me `a[i]` litre tel hai. Fire `i` aur `i + 1` padosi hain, aur fire `n` fire `1` ki padosi hai.

Retili aandhi fires ko ek ek karke bujhati hai jab tak ek bhi na bache. Har baar agli fire abhi jal rahi fires me se random chuni jaati hai, sabka chance barabar.

Fire bujhne se **theek pehle** uski **chain** dekho: wo fire khud, aur wo saari fires jin tak baar baar jalte hue padosi par jaakar, dono directions me, pahunch sakte hain. Agar is chain ki fires ka tel jodkar `T` hai, to captain report me `T²` (`T · T`) likhta hai.

**Report ke saare `n` numbers ke jod ki expected value nikaalo.** Ye ek fraction `P / Q` hai. Ise modulo `M = 998244353` print karo, yaani wo number `x` jiske liye `0 ≤ x < M` aur `x · Q ≡ P (mod M)`.

Function `expectedReport(a)` likho (Python aur C me: `expected_report`) jo `x` lautaye.
