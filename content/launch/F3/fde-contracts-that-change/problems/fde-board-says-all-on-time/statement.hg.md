Ek steel mill ke yard mein bada board hai, jo railway ki wagon feed se chalta hai. Tuesday raat ek district ke tracker mein bijli nahi thi. Us raat board bolta raha ki 40 mein se 38 wagon time par hain aur average delay 3 minute hai. Sach ye tha ki aadhe wagon kahan hain kisi ko pata nahi tha, aur subah chaar baje furnace mein ore kam pad gaya.

"*Not told* wala dabba jis din se board laga hai, 0 hi dikhata hai," yard master Mrs. Kujur kehti hain. "Aur us raat tonnes bhi kam dikh rahe the."

**`board(wagons)` mein kya galat hai dhoondo aur theek karo.** Har wagon ek dict hai jisme `no` hai, aur railway ko pata ho to `late_min` (kitne minute late, time par ho to `0`) aur `tonnes` (uska load, khaali wagon ka `0`). Jab railway ko value pata nahi hoti, kuch zone naam hi nahi bhejte aur kuch `null` bhejte hain.

Board ko ye dikhana hai:

- `on_time`: kitne wagon ke baare mein **pata** hai ki wo 15 minute ya kam late hain;
- `late`: kitne ke baare mein pata hai ki wo 15 minute se zyada late hain;
- `not_told`: kitne wagon ka delay pata nahi hai;
- `average`: jo delay pata hain unka average, poore minute mein, aadha upar ki taraf; ek bhi delay pata na ho to `None`;
- `tonnes`: total load, par tabhi jab **har** wagon ka load pata ho; warna `None`, aur board ek dash dikhata hai.
