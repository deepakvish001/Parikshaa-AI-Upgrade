Har shaam Shanti Nagar ke ladke dairy ke peeche wali gali me gully cricket khelte hain. Gali patli hai, isliye niyam khaas hain. Har ball par batter **1 run** ya **2 runs** leta hai (eenton ke beech daud kar), ya **4 runs** jab ball saamne wale ghar ki deewar se lagti hai. Koi 3 nahi aur koi 6 nahi, aur is samasya me hum sirf un balls ko dekhte hain jin par run bante hain.

Ritesh ko jeetne ke liye theek `n` run aur chahiye. Wo sochta hai ki run kitne alag kramon me aa sakte hain. Kram maayne rakhta hai: `1, 2` (pehle single, phir double) aur `2, 1` do alag kram hain. Jaise, 4 run aise aa sakte hain: `1, 1, 1, 1` ya `1, 1, 2` ya `1, 2, 1` ya `2, 1, 1` ya `2, 2` ya `4`: 6 kram.

Tumhe `t` targets milte hain. **Har `n` ke liye shots ke un kramon ki ginti print karo (har shot 1, 2 ya 4 run) jo milkar theek `n` banate hain.** Agar `n` `0` hai, to Ritesh jeet chuka hai aur theek 1 kram hai: aur koi ball mat khelo.

Ise ek recursive function `ways(n)` se likho:

- agar `n` 0 se neeche hai, to aakhri shot target se aage nikal gaya: `0` lautao;
- agar `n` 0 hai, to run theek jud gaye: `1` lautao;
- warna pehli ball 1, 2 ya 4 hai, aur jawab `ways(n - 1) + ways(n - 2) + ways(n - 4)` hai.

Limits jaan-boojh kar chhoti hain: ye seedhi recursion kaafi tez hai. Editorial me tum iske calls ginoge.
