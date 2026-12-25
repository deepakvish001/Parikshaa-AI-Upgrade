Dussehra mele ke ek stall par `R` rows aur `C` columns wale bulbs ka board hai. Roshni wala saanp row 0, column 0 par length 1 se shuru hota hai. Mithaiyan ek ek karke rakhi jati hain: board par sirf list ki agli mithai hoti hai. Har move `U`, `D`, `L` ya `R` hai aur head ko ek cell le jata hai.

**Har move ke baad score print karo, yaani khayi gayi mithaiyon ki ginti. Saanp crash kare to `-1` print karke ruk jao.** Agar naya head abhi wali mithai par hai, to saanp use khata hai aur 1 lamba hota hai: tail wahi rehti hai. Warna pehle tail wali cell khali hoti hai, phir head aata hai. Head board se bahar jaye ya apne body wali cell par aaye to crash hai.

Function `playSnake` likho (Python aur C me: `play_snake`) jo moves chalaye.
