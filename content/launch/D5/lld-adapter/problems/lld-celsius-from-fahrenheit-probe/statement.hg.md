**`ProbeAdapter` aur `HeatAlarm` classes likho**, taaki purana Fahrenheit probe har us jagah chale jahan Celsius thermometer chahiye.

Do cheezein di hui hain:

- `Thermometer` interface jisme ek method hai, `read()`: abhi ka temperature, poore degree Celsius mein;
- purani class `FahrenheitProbe`. Uska method `readFahrenheit()` abhi ka temperature poore degree Fahrenheit mein deta hai. Is class ko tum badal nahi sakte.

Ye likho:

- `ProbeAdapter(probe)` ek `Thermometer` hai. `read()` probe ka temperature Celsius mein deta hai: `(f - 32) * 5 / 9`, neeche round karke. `f` kabhi 32 se kam nahi hota.
- `HeatAlarm(thermometer, limit)` koi bhi `Thermometer` leta hai. `tooHot()` true deta hai jab thermometer `limit` degree Celsius se **zyada** bataye, warna false.

Niyam:

- Temperature har waqt badalta hai. `read()` ka har call probe se **theek ek baar** poochta hai, aur `tooHot()` ka har call apne thermometer se theek ek baar. Object banate waqt kuch nahi poochha jaata.
- Tumhari classes ke aas paas ke program ke paas apna ek thermometer bhi hai, `CelsiusMeter`, aur wo use tumhare `HeatAlarm` ko deta hai. Isliye alarm ye na pooche ki use kaunsi class mili.

Python mein methods ke naam `read_fahrenheit` aur `too_hot` hain.
