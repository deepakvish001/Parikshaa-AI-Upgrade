Aise sliders design karo jinke levels snapshot ke roop me save hokar baad me padhe ja sakein.

`1` se `n` tak numbered `n` sliders hain, sab level `0` par.

- `moveSlider(slider, level)`: slider ko `level` par rakho. Usse theek pehle wala level lautao.
- `savePreset()`: **saare** sliders ke abhi wale levels yaad rakho. Is preset ka number lautao: pehle ka `0`, phir `1`, `2` aur aage.
- `levelIn(preset, slider)`: us saved preset me slider ka level lautao. Poochha gaya preset hamesha pehle se saved hota hai.

Baad me slider badalne se koi saved preset kabhi nahi badalta.

**Class `Equalizer` likho**, constructor `Equalizer(n)` aur ye teen methods ke saath. `n` aur presets ki ginti dono badi ho sakti hain, isliye har save par saare sliders copy karna bahut slow aur bahut bada hai. Python aur C me naam `move_slider`, `save_preset` aur `level_in` hain (C me `equalizer_new` bhi).
