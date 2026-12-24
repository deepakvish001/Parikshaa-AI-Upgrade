Arjun ke music app me `n` sliders wala equalizer hai, number `1` se `n` tak. Saare sliders level `0` se shuru hote hain. Wo unhe khiskaata hai aur sound pasand aane par preset save karta hai.

- `moveSlider(slider, level)`: slider ko `level` par rakho. Usse theek pehle wala level lautao.
- `savePreset()`: **saare** sliders ke abhi wale levels yaad rakho. Is preset ka number lautao: pehle ka `0`, phir `1`, `2` aur aage.
- `levelIn(preset, slider)`: us saved preset me slider ka jo level tha wo lautao. Poochha gaya preset hamesha pehle se saved hota hai.

Baad me slider khiskaane se koi saved preset kabhi nahi badalta.

**Class `Equalizer` likho**, constructor `Equalizer(n)` aur ye teen methods ke saath. `n` aur presets ki ginti dono badi ho sakti hain, isliye har save par saare sliders copy karna bahut slow aur bahut bada hai. Python aur C me naam `move_slider`, `save_preset` aur `level_in` hain (C me `equalizer_new` bhi).
