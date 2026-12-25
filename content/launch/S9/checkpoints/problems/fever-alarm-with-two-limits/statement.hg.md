Ek bedside monitor ek ke baad ek `n` temperature readings leta hai. Readings degree ke dasve hisse me poore numbers hain, yaani `1005` ka matlab 100.5 degree. Alarm ki do limits hain, `high` aur `low`, jahan `low < high`.

Alarm shuru me **off** hai. Har reading par:

- agar wo off hai aur reading `high` ya zyada hai, to wo **on** ho jaata hai;
- agar wo on hai aur reading `low` ya kam hai, to wo **off** ho jaata hai;
- warna jaisa hai waisa rehta hai.

Reading **bajti** hai agar us reading ke theek baad alarm on hai. **Episode** bajne wali readings ka sabse lamba lagataar block hai.

**Episodes ki ginti aur sabse lambe episode ki readings ki ginti batao.**

Function `watchAlarm(n, high, low, t)` likho (Python aur C me: `watch_alarm`) jo ye do numbers lautaye.
