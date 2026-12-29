**`Settings` aur `SettingsBox` classes likho**, taaki threads kisi bhi pal poori settings padh sakein jab doosre unhe badal rahe hon.

`Settings` banne ke baad kabhi nahi badalti:

- `Settings(long version, Map<String, Integer> values)`
- `long version()`
- `int get(String key)`: value, ya `-1` jab key nahi hai.
- `Map<String, Integer> asMap()`: saari keys aur values. Caller is map ke saath kuch bhi kare, `Settings` waisi hi rehti hain. Ye aisa map ho sakta hai jo badalne se mana kare.

`SettingsBox` abhi ki settings rakhta hai:

- `SettingsBox(Map<String, Integer> first)`: version `1` se shuru hota hai.
- `Settings current()`: abhi ki settings. Ye **kabhi wait nahi karta**, update chalte waqt bhi nahi.
- `Settings update(Edit edit)`: `edit.next(now)` ko abhi ki settings deta hai aur **saari** nayi values ka map leta hai. Unhe ek nayi `Settings` ki tarah jagah par rakhta hai, version ek zyada, aur wahi object return karta hai.

`Edit` interface diya hua hai. Program jo maps tumhe deta hai unhe rakhta hai aur baad mein badalta hai; kisi ko pata nahi chalna chahiye.

Kai threads ke saath ye sach rehna chahiye: har update unhi settings par banta hai jinhe wo badal raha hai. Jab `8` threads ek value mein 1 jodte hain, to wo 8 badhti hai aur version bhi. Iske liye edit se ek se zyada baar poocha ja sakta hai; sirf aakhri jawab ginta hai. Reader ko purani settings dikhti hain ya nayi, mix kabhi nahi.
