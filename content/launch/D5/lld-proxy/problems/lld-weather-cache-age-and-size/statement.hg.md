**`CachedWeather` class likho**, jo ek dheeme weather station ke aage khadi hoti hai aur uske jawab kuch der rakhti hai.

Do interfaces diye hue hain: `Weather` jisme `report(city)` ek word deta hai, aur `Clock` jisme `now()` minute deta hai. Waqt kabhi peeche nahi jaata. Station kharab ho to `down` kehta hai.

`CachedWeather(real, clock, maxAge, maxSize)` khud ek `Weather` hai. Wo ek city ka zyada se zyada ek jawab rakhta hai aur kul milakar zyada se zyada `maxSize` jawab. Jawab ki **umar** `now()` minus wo minute hai jab wo laaya gaya tha.

`report(city)` aise chalta hai:

1. Rakha hua jawab jiski umar `maxAge` ya kam ho, wahi diya jaata hai. `real` ko call nahi hota.
2. Warna `real.report(city)` ek baar call hota hai.
   - Jawab `down` ho to city ka rakha hua jawab diya jaata hai, chahe kitna bhi purana ho; wo na ho to `down`. `down` kabhi rakha nahi jaata, aur cache se kuch nahi nikalta.
   - Koi aur jawab is minute ke saath rakha jaata hai, city ke purane jawab ki jagah, aur return hota hai.
3. Jis city ka koi rakha hua jawab nahi, use **bhare hue** cache mein jagah dene se pehle jagah banti hai: `maxAge` se purane saare jawab nikalte hain. Agar koi itna purana nahi tha, to wo city nikalti hai jiski aakhri `report` call sabse peeche hai.

Rakha hua jawab dena bhi us city ki `report` call gina jaata hai, `down` wale case mein bhi, par isse jawab ki umar kam nahi hoti.

- `forget(city)` city ka jawab hata deta hai. Jawab tha to true, warna false.
- `cities()` un cities ko deta hai jinka jawab rakha hai, taaza ya purana: jiski aakhri `report` call sabse purani hai wo pehle.
