**Alarm ke episodes ki ginti aur sabse lambe episode ki readings ki ginti batao.**

`n` temperature readings degree ke dasve hisse me hain (`1005` matlab 100.5 degree). Alarm ki do limits `high` aur `low` hain, jahan `low < high`, aur wo shuru me **off** hai. Har reading par:

- off hai aur reading `high` ya zyada hai, to **on**;
- on hai aur reading `low` ya kam hai, to **off**;
- warna jaisa hai waisa.

Reading **bajti** hai agar uske theek baad alarm on hai. **Episode** bajne wali readings ka sabse lamba lagataar block hai.

Function `watchAlarm(n, high, low, t)` likho (Python aur C me: `watch_alarm`) jo ye do numbers lautaye.
