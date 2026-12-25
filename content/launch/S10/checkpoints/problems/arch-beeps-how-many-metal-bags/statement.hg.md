`n` bags ek line me rakhe hain, number `1` se `n` tak. Kuch bags ke andar metal hai. Ek detector arch line par chalaya jaata hai aur har bag par rukta hai. Bag `i` par wo **tab beep karta hai jab kam se kam ek metal bag bag `i` se `r` ya kam doori par ho**, yaani bags `i−r` se `i+r` me. Readings ek string `beep` hain: character `i` beep ke liye `1` aur khamoshi ke liye `0` hai.

Officers ne kuch bags haath se khol kar bhi dekhe hain. String `opened` me character `i` `1` hai agar bag `i` khola gaya aur usme **koi metal nahi** tha. Character `0` ka matlab hai ki use kisi ne nahi khola.

**Kam se kam aur zyada se zyada kitne bags me metal ho sakta hai, taaki har reading aur har khola hua bag sahi baithe?** Agar metal bags ka koi bhi chunav inse match nahi karta, to jawab `-1` hai.

Function `metalRange(n, r, beep, opened)` likho (Python aur C me: `metal_range`).
