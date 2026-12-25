`n` suspects ek jheel ke gol track par cycle chalaate rehte hain, track ki lambai `L` metre hai. Track ki positions `0` se `L - 1` tak cycle ki disha me numbered hain. Second `0` par suspect `i` position `x_i` par hai, aur wo usi disha me hamesha `v_i` metre per second ki ek jaisi speed se chalta hai.

Har suspect ke paas ek chhupa hua tracker hai. Detective Iqbal ka pager **har baar tab beep karta hai jab do suspects** second `0` ke baad kisi pal ek hi point par hon, aur unki speed alag ho. Har aisi jodi ke liye ek beep: agar teen suspects ek saath ek point par hon aur teeno speeds alag hon, to teen beeps. Barabar speed wale suspects kabhi beep nahi karwate, aur second `0` par jo hota hai wo nahi ginta.

**Wo sabse chhota poora second `T` batao jab tak pager kam se kam `k` baar beep kar chuka ho** (second `T` par hone wali beeps bhi gini jaati hain). Agar wo kabhi `k` baar beep nahi karta, to `-1` print karo.

Function `kthBeep(n, L, k, x, v)` likho (Python aur C me: `kth_beep`).
