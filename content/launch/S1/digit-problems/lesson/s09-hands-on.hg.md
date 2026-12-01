**Binary se wapas decimal.** Input ek binary number hai jo aam integer ki tarah padha jaata hai, jaise `1101`. Uski decimal value `13` chhaapo. Starter `value` chhaapta hai, jo abhi 0 hai. Ek digit loop likho:

1. Aakhri digit `% 10` se lo (wo 0 ya 1 hai).
2. `value` me `digit * place` jodo; `place` 1 se shuru hota hai aur har round dugna hota hai: 1, 2, 4, 8.
3. Digit ko `/ 10` se hatao.

Pehle `1101` trace karo: daayein se digits 1, 0, 1, 1, yaani 1 + 0 + 4 + 8 = 13.
