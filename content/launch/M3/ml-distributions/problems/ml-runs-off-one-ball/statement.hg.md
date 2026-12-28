Cricket match ki agli ball kuch hi tareekon se khatam ho sakti hai. Har tareeke ke liye hume uske run, $x_i$, aur uska **chance**, $p_i$, pata hai. Saare chance jodne par 1 aata hai. Aisi table ko **distribution** kehte hain. Is league mein fine lagne par run kat bhi sakte hain, isliye koi value negative ho sakti hai.

**Mean** $m$ bahut lambe samay mein ek ball par aane wale average run hain. Jis value ka chance bada hai, wo zyada ginti hai:

$$m = \sum_i p_i \cdot x_i$$

**Variance** $v$ batata hai ki run aam taur par mean se kitni door girte hain. Ye bhi waisa hi average hai, bas $m$ se squared doori ka:

$$v = \sum_i p_i \cdot (x_i - m)^2$$

**`runs_mean_and_variance(runs, chance)` likho.** Dono barabar lambai ke 1-D arrays hain: `runs` mein whole numbers aur `chance` mein floats hain. Mean aur variance isi kram mein return karo. Inputs ko mat badalna.

Jis table mein sirf 0 aur 1 hon (jaise wicket nahi aur wicket), wo ek aam case hai, aur sirf ek value wali table bhi.
