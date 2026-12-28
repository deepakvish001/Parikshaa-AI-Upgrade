Meena Indore mein kirana ki dukaan chalati hai. Wo shelf ke daam un cheezon se compare karna chahti hai jo rupaye mein nahi hain, isliye har daam ko **0 se 1 tak** ka number banna hai. Sabse saste item ko 0 milta hai, sabse mehenge ko 1, aur baaki beech mein apni jagah par rehte hain:

$$v_i = \frac{x_i - x_{\text{min}}}{x_{\text{max}} - x_{\text{min}}}$$

Yahan $x_i$ item $i$ ka daam hai, $x_{\text{min}}$ shelf ka sabse chhota daam, $x_{\text{max}}$ sabse bada daam, aur $v_i$ naya number.

**`zero_to_one(prices)` likho.** `prices` ek 1-D float array hai. Utni hi lambai ka naya float array usi kram mein return karo. Agar saare daam barabar hon, to har naya number `0` hai. `prices` ko mat badalna.

Ek nayi baat: NumPy array apni saari values par ek saath kaam karta hai. Agar `a` array hai, to `a - 3` har value se 3 ghatata hai aur `a / 2` har value ko aadha karta hai, bina loop ke. `a.min()` uski sabse chhoti value hai aur `a.max()` sabse badi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
