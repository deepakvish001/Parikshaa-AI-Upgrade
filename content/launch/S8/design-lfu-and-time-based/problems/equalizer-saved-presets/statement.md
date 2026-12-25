Arjun's music app has an equalizer with `n` sliders, numbered `1` to `n`. All sliders start at level `0`. He moves them and, when he likes the sound, saves a preset.

- `moveSlider(slider, level)`: set the slider to `level`. Return the level it had just before.
- `savePreset()`: remember the levels of **all** sliders as they are now. Return the number of this preset: `0` for the first, then `1`, `2` and so on.
- `levelIn(preset, slider)`: return the level that the slider had in that saved preset. The preset asked for is always already saved.

Moving a slider later never changes a saved preset.

**Write the class `Equalizer`** with the constructor `Equalizer(n)` and these three methods. Both `n` and the number of presets can be large, so copying all sliders on every save is too slow and too big. In Python and C the names are `move_slider`, `save_preset` and `level_in` (C also: `equalizer_new`).
