`n` students ek line me khade hain aur har ek **right** ki taraf dekhta hai. Student `i` ki height `h[i]` hai.

Student `i`, student `j` (jo `i` ke right me hai) ko **dekh** sakta hai agar dono ke beech sab **dono se strictly chhote** hon. Padosi hamesha ek doosre ko dekhte hain. Dono me se chhote ke **barabar** height wala student nazar rok deta hai.

Jaise `5 3 4 4 2 6` me pehla student (height `5`) `3`, pehle `4` aur `6` ko dekhta hai, par doosre `4` ko nahi, kyunki pehla `4` rokta hai. Yaani ginti 3 hai.

**Har student ke liye print karo ki wo right me kitne students dekh sakta hai.** Aakhri wala kisi ko nahi dekhta: `0`.

`countVisible(h)` function likho (Python aur C me: `count_visible`) jo ginti lautaaye. **Indices ka stack** use karo: `10^5` students ke liye har joda check karna bahut slow hai.
