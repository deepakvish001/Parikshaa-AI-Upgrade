Jodhpur ka electricity office jaanna chahta hai ki agle mahine kaunse meter kharab honge. Uske paas purani rows hain jinme **answer** hai (1: meter kharab hua, 0: nahi hua) aur nayi rows jinme answer nahi hai. Har column meter ke baare mein ek number hai.

Pehle model ne saare columns liye. Purani rows mein wo 100 mein se 99 par sahi tha, par nayi rows par sikka uchhalne se bas thoda behtar. Wajah ab pata hai: kuch columns answer pata chalne ke **baad** hi bhare gaye the. Nayi rows mein in columns mein aisi cheez hai jiska answer se koi lena dena nahi, jaise har jagah 0 ya koi bachi hui value. Kisi ne nahi likha ki wo kaunse columns hain, ya kitne.

Baaki columns imaandaar hain: purani aur nayi rows mein ek jaisa chalte hain. Par koi imaandaar column akela achha nahi hai. Har ek answer ke baare mein thoda sa hi batata hai, aur unhe mil kar kaam karna padta hai. Column answer ke saath badh bhi sakta hai aur ghat bhi, columns ke size bahut alag hain, aur kuch mein har jagah ek hi value hai.

**`predict_new(old, answer, new)` likho.** `old` shape `(n, d)` ka float array hai, `answer` `n` zero aur one ka 1-D array, `new` shape `(u, d)` ka float array jisme wahi columns hain. `u` predictions return karo, har ek 0 ya 1. Inputs ko mat badalna.

**Bar:** har test mein, test ke saare cases mila kar, 100 mein se kam se kam 85 nayi rows sahi honi chahiye. Jo bhi tareeka wahan tak pahunche, chalega. Hamesha ek hi answer dene par lagbhag 50 milte hain, pehle model ko aksar lagbhag 60, aur sabse achhe imaandaar column ko akele lagbhag 75.

Function ke aas paas ka program cases padhta hai aur tumhari predictions print karta hai.
