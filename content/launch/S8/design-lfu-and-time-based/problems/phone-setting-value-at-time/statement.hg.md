Meena ka phone apni settings (brightness, ring volume wagairah) ki diary rakhta hai. Har setting ka ek number hai. Phone changes usi waqt likhta hai jab wo hote hain, isliye **har naye change ka time pichhle saare changes se baad ka hota hai**.

- `change(setting, time, value)`: `time` se setting ki value `value` hai. Is change se theek pehle wali value lautao, ya `-1` agar pehle kabhi change nahi hui.
- `valueAt(setting, time)`: `time` par setting ki jo value thi wo lautao. Theek `time` par hua change bhi ginta hai. `time` tak koi change na hua ho to `-1` lautao.

`valueAt` me poochha gaya `time` koi bhi pal ho sakta hai, purana ya naya. Purani value kabhi phenki nahi jaati.

**Class `SettingsLog` likho**, constructor `SettingsLog()` aur ye do methods ke saath, har ek poori diary padhne se bahut tez. Python aur C me method `valueAt` ka naam `value_at` hai (C me `log_new` bhi).
