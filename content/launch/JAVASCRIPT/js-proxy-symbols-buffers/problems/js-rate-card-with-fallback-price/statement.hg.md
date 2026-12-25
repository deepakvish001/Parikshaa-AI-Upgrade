Post office ki ek branch ki apni rate card hai. Ye card apne prototype se head office ki card inherit karti hai.

**`withFallback(card, fallback)` likho.** Ye `card` ka view return karta hai:

- jo naam card ke paas hai, apna ya inherited, use padhne par wahi value milti hai, chahe wo `0` ya `undefined` ho;
- jo naam `name in card` ko nahi milta, use padhne par `fallback(name)` milta hai, us read ke liye ek hi baar call hokar.

Fallback price **store nahi hoti**: card jaisi thi waisi rehti hai. View par write, delete aur `in` waise hi chalte hain jaise card par.
