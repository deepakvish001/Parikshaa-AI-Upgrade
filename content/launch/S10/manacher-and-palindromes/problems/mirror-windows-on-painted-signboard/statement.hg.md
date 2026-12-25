Ek bada signboard `h` rows aur `w` columns ke grid jaisa paint hua hai. Har cell me ek small letter hai.

**Window** cells ka ek rectangle hai: kuch padosi rows aur kuch padosi columns. Painter kisi window ko **mirror-safe** kehta hai jab **window ke andar har row left se right aur right se left same padhi jaati hai**. Rows ek doosre se alag ho sakti hain.

**Mirror-safe windows gino.** Do windows alag hain agar unke cells alag jagah par hain.

Function `mirrorWindows(board)` likho (Python aur C me: `mirror_windows`) jo ye ginti lautaye. `board` rows ki list hai.
